import express from 'express';
import {
    getAdminStats,
    getUsers,
    getAllProjects,
    getProjectDetails,
    getRecentActivities,
    deleteUser,
    deleteProject,
    updateUserBilling,
    getSettings,
    updateSettings,
    adminOnly
} from '../controllers/adminController.js';
import protect from '../middleware/auth.js';

const router = express.Router();

// Barcha admin routelari uchun JWT va admin roli tekshiriladi
router.use(protect, adminOnly);

router.get('/stats', getAdminStats);
router.get('/users', getUsers);
router.get('/projects', getAllProjects);
router.get('/projects/:id', getProjectDetails);
router.delete('/projects/:id', deleteProject);
router.get('/activities', getRecentActivities);
router.put('/users/:id/billing', updateUserBilling);
router.get('/settings', getSettings);
router.put('/settings', updateSettings);
router.delete('/users/:id', deleteUser);

export default router;
