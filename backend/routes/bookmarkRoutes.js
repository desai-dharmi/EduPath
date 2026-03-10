import express from 'express';
import { getBookmarks, addBookmark, removeBookmark } from '../controllers/bookmarkController.js';
import requireAuth from '../middleware/auth.js';

const router = express.Router();

router.get('/', requireAuth, getBookmarks);
router.post('/', requireAuth, addBookmark);
router.delete('/:id', requireAuth, removeBookmark);

export default router;
