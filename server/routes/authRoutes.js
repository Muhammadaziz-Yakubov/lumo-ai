import express from 'express';
import {
    register, login, googleLogin, githubLogin, adminLogin, getProfile, updateProfile,
    updatePassword, upgradePlan, deleteAccount,
} from '../controllers/authController.js';
import protect from '../middleware/auth.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/google', googleLogin);
router.post('/github', githubLogin);
router.post('/admin-login', adminLogin);

router.get('/profile', protect, getProfile);
router.put('/update-profile', protect, updateProfile);
router.put('/update-password', protect, updatePassword);
router.put('/upgrade-plan', protect, upgradePlan);
router.delete('/delete-account', protect, deleteAccount);

export default router;
