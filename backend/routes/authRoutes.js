import express from 'express';
import { signup, login, resetPassword, logout } from '../controllers/authController.js';
import requireAuth from '../middleware/auth.js';

const router = express.Router();

router.post('/signup', signup);
router.post('/login', login);
router.post('/reset-password', resetPassword);
router.post('/logout', requireAuth, logout);

export default router;
