import express from 'express';
import { getUserProfile, updateUserProfile } from '../controllers/profileController.js';
import requireAuth from '../middleware/auth.js';

const router = express.Router();

router.get('/profile', requireAuth, getUserProfile);
router.put('/profile', requireAuth, updateUserProfile);

export default router;
