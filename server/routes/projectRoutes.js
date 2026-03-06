import express from 'express';
import {
    createProject,
    getProjects,
    getProject,
    updateProject,
    togglePin,
    deleteProject,
} from '../controllers/projectController.js';
import protect from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.route('/')
    .post(createProject)
    .get(getProjects);

router.route('/:id')
    .get(getProject)
    .put(updateProject)
    .delete(deleteProject);

router.put('/:id/pin', togglePin);

export default router;
