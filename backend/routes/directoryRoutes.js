import express from 'express';
import { getColleges, getCollegeById, getScholarships, getTimelineEvents } from '../controllers/directoryController.js';

const router = express.Router();

router.get('/colleges', getColleges);
router.get('/colleges/:id', getCollegeById);
router.get('/scholarships', getScholarships);
router.get('/timeline/events', getTimelineEvents);

export default router;
