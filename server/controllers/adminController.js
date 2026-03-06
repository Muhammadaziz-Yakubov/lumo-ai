import User from '../models/User.js';
import Project from '../models/Project.js';
import Activity from '../models/Activity.js';
import Setting from '../models/Setting.js';

// GET /api/admin/settings
export const getSettings = async (req, res) => {
    try {
        const settings = await Setting.find();
        res.json(settings);
    } catch (error) {
        res.status(500).json({ message: 'Server xatoligi', error: error.message });
    }
};

// PUT /api/admin/settings
export const updateSettings = async (req, res) => {
    try {
        const { settings } = req.body; // Array of { key, value }

        const updates = settings.map(item =>
            Setting.findOneAndUpdate(
                { key: item.key },
                { value: item.value },
                { upsert: true, new: true }
            )
        );

        const results = await Promise.all(updates);
        res.json({ message: "Tizim sozlamalari yangilandi", results });
    } catch (error) {
        res.status(500).json({ message: 'Server xatoligi', error: error.message });
    }
};

// Admin middleware
export const adminOnly = (req, res, next) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Admin huquqi talab qilinadi' });
    }
    next();
};

// GET /api/admin/stats
export const getAdminStats = async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();
        const totalProjects = await Project.countDocuments();
        const proUsers = await User.countDocuments({ plan: 'pro' });
        const businessUsers = await User.countDocuments({ plan: 'business' });

        const revenue = (proUsers * 12) + (businessUsers * 39);

        // Oxirgi 7 kun statistikasi
        const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
        const newUsersWeek = await User.countDocuments({ createdAt: { $gte: weekAgo } });
        const newProjectsWeek = await Project.countDocuments({ createdAt: { $gte: weekAgo } });

        // Oylik o'sish
        const monthAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
        const twoMonthsAgo = new Date(Date.now() - 60 * 24 * 60 * 60 * 1000);
        const usersThisMonth = await User.countDocuments({ createdAt: { $gte: monthAgo } });
        const usersLastMonth = await User.countDocuments({ createdAt: { $gte: twoMonthsAgo, $lt: monthAgo } });
        const userGrowth = usersLastMonth > 0 ? (((usersThisMonth - usersLastMonth) / usersLastMonth) * 100).toFixed(1) : 100;

        res.json({
            totalUsers,
            totalProjects,
            proUsers,
            businessUsers,
            revenue,
            newUsersWeek,
            newProjectsWeek,
            userGrowth: parseFloat(userGrowth),
            planDistribution: {
                free: totalUsers - proUsers - businessUsers,
                pro: proUsers,
                business: businessUsers,
            },
        });
    } catch (error) {
        res.status(500).json({ message: 'Server xatoligi', error: error.message });
    }
};

// GET /api/admin/users
export const getUsers = async (req, res) => {
    try {
        const { search, page = 1, limit = 20 } = req.query;
        const filter = {};

        if (search) {
            filter.$or = [
                { name: { $regex: search, $options: 'i' } },
                { email: { $regex: search, $options: 'i' } },
            ];
        }

        const skip = (page - 1) * limit;
        const users = await User.find(filter)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(parseInt(limit));

        const total = await User.countDocuments(filter);

        // Har bir user uchun loyiha soni
        const usersWithProjects = await Promise.all(
            users.map(async (user) => {
                const projectCount = await Project.countDocuments({ userId: user._id });
                return { ...user.toObject(), projectCount };
            })
        );

        res.json({
            users: usersWithProjects,
            pagination: { total, page: parseInt(page), pages: Math.ceil(total / limit) },
        });
    } catch (error) {
        res.status(500).json({ message: 'Server xatoligi', error: error.message });
    }
};

// GET /api/admin/projects
export const getAllProjects = async (req, res) => {
    try {
        const { page = 1, limit = 20 } = req.query;
        const skip = (page - 1) * limit;

        const projects = await Project.find()
            .populate('userId', 'name email')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(parseInt(limit));

        const total = await Project.countDocuments();

        res.json({
            projects,
            pagination: { total, page: parseInt(page), pages: Math.ceil(total / limit) },
        });
    } catch (error) {
        res.status(500).json({ message: 'Server xatoligi', error: error.message });
    }
};

// GET /api/admin/activities
export const getRecentActivities = async (req, res) => {
    try {
        const activities = await Activity.find()
            .populate('userId', 'name email')
            .sort({ createdAt: -1 })
            .limit(50);

        res.json(activities);
    } catch (error) {
        res.status(500).json({ message: 'Server xatoligi', error: error.message });
    }
};

// GET /api/admin/projects/:id
export const getProjectDetails = async (req, res) => {
    try {
        const project = await Project.findById(req.params.id)
            .populate('userId', 'name email plan');
        if (!project) return res.status(404).json({ message: 'Loyiha topilmadi' });
        res.json(project);
    } catch (error) {
        res.status(500).json({ message: 'Server xatoligi', error: error.message });
    }
};

// PUT /api/admin/users/:id/billing
export const updateUserBilling = async (req, res) => {
    try {
        const { plan, credits } = req.body;
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ message: 'Foydalanuvchi topilmadi' });

        if (plan) user.plan = plan;
        if (credits !== undefined) user.credits = credits;

        await user.save();
        res.json({ message: "Billing ma'lumotlari yangilandi", user });
    } catch (error) {
        res.status(500).json({ message: 'Server xatoligi', error: error.message });
    }
};

// DELETE /api/admin/projects/:id
export const deleteProject = async (req, res) => {
    try {
        const project = await Project.findByIdAndDelete(req.params.id);
        if (!project) return res.status(404).json({ message: 'Loyiha topilmadi' });
        res.json({ message: "Loyiha tizimdan o'chirildi" });
    } catch (error) {
        res.status(500).json({ message: 'Server xatoligi', error: error.message });
    }
};

// DELETE /api/admin/users/:id
export const deleteUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ message: 'Foydalanuvchi topilmadi' });
        if (user.role === 'admin') return res.status(400).json({ message: "Adminni o'chirib bo'lmaydi" });

        await Project.deleteMany({ userId: user._id });
        await Activity.deleteMany({ userId: user._id });
        await User.findByIdAndDelete(user._id);

        res.json({ message: "Foydalanuvchi o'chirildi" });
    } catch (error) {
        res.status(500).json({ message: 'Server xatoligi', error: error.message });
    }
};
