import Project from '../models/Project.js';
import User from '../models/User.js';
import Activity from '../models/Activity.js';

// POST /api/projects
export const createProject = async (req, res) => {
    try {
        const { name, description, content, result, status } = req.body;
        if (!name) return res.status(400).json({ message: 'Loyiha nomi kiritish shart' });

        const user = await User.findById(req.user._id);
        const creditCost = 5;

        if (user.credits < creditCost) {
            return res.status(400).json({ message: "Kreditlar yetarli emas. Rejangizni yangilang." });
        }

        user.credits -= creditCost;
        user.totalCreditsUsed += creditCost;
        await user.save();

        const project = await Project.create({
            userId: req.user._id,
            name,
            description: description || '',
            content: content || '',
            result: result || '',
            status: status || 'draft',
            creditsUsed: creditCost,
            versions: result ? [{ content: content || '', result, createdAt: new Date() }] : [],
        });

        await Activity.create({
            userId: req.user._id,
            type: 'project_created',
            description: `"${name}" loyihasi yaratildi`,
            metadata: { projectId: project._id, projectName: name, creditsAmount: creditCost },
        });

        res.status(201).json(project);
    } catch (error) {
        res.status(500).json({ message: 'Server xatoligi', error: error.message });
    }
};

// GET /api/projects
export const getProjects = async (req, res) => {
    try {
        const { search, pinned } = req.query;
        const filter = { userId: req.user._id };

        if (search) {
            filter.$or = [
                { name: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } },
            ];
        }
        if (pinned === 'true') filter.pinned = true;

        const projects = await Project.find(filter).sort({ pinned: -1, createdAt: -1 });
        res.json(projects);
    } catch (error) {
        res.status(500).json({ message: 'Server xatoligi', error: error.message });
    }
};

// GET /api/projects/:id
export const getProject = async (req, res) => {
    try {
        const project = await Project.findOne({ _id: req.params.id, userId: req.user._id });
        if (!project) return res.status(404).json({ message: 'Loyiha topilmadi' });
        res.json(project);
    } catch (error) {
        res.status(500).json({ message: 'Server xatoligi', error: error.message });
    }
};

// PUT /api/projects/:id
export const updateProject = async (req, res) => {
    try {
        const project = await Project.findOne({ _id: req.params.id, userId: req.user._id });
        if (!project) return res.status(404).json({ message: 'Loyiha topilmadi' });

        const { name, description, content, result, status } = req.body;

        // Versiya saqlash (agar result o'zgarsa)
        if (result && result !== project.result) {
            project.versions.push({
                content: project.content,
                result: project.result,
                createdAt: new Date(),
            });
        }

        project.name = name || project.name;
        project.description = description !== undefined ? description : project.description;
        project.content = content !== undefined ? content : project.content;
        project.result = result !== undefined ? result : project.result;
        project.status = status || project.status;

        await project.save();

        await Activity.create({
            userId: req.user._id,
            type: 'project_updated',
            description: `"${project.name}" loyihasi yangilandi`,
            metadata: { projectId: project._id, projectName: project.name },
        });

        res.json(project);
    } catch (error) {
        res.status(500).json({ message: 'Server xatoligi', error: error.message });
    }
};

// PUT /api/projects/:id/pin
export const togglePin = async (req, res) => {
    try {
        const project = await Project.findOne({ _id: req.params.id, userId: req.user._id });
        if (!project) return res.status(404).json({ message: 'Loyiha topilmadi' });

        project.pinned = !project.pinned;
        await project.save();

        await Activity.create({
            userId: req.user._id,
            type: project.pinned ? 'project_pinned' : 'project_unpinned',
            description: `"${project.name}" ${project.pinned ? 'yulduzlandi' : 'yulduzdan olib tashlandi'}`,
            metadata: { projectId: project._id, projectName: project.name },
        });

        res.json(project);
    } catch (error) {
        res.status(500).json({ message: 'Server xatoligi', error: error.message });
    }
};

// DELETE /api/projects/:id
export const deleteProject = async (req, res) => {
    try {
        const project = await Project.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
        if (!project) return res.status(404).json({ message: 'Loyiha topilmadi' });

        await Activity.create({
            userId: req.user._id,
            type: 'project_deleted',
            description: `"${project.name}" loyihasi o'chirildi`,
            metadata: { projectName: project.name },
        });

        res.json({ message: "Loyiha o'chirildi" });
    } catch (error) {
        res.status(500).json({ message: 'Server xatoligi', error: error.message });
    }
};
