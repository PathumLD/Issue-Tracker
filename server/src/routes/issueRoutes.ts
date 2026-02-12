import express from 'express';
import {
    createIssue,
    getIssues,
    getIssueById,
    updateIssue,
    deleteIssue,
    getIssueStats
} from '../controllers/issueController';
import { authMiddleware } from '../middleware/auth';

const router = express.Router();

// All routes require authentication
router.use(authMiddleware);

// Issue CRUD routes
router.post('/', createIssue);
router.get('/', getIssues);
router.get('/stats', getIssueStats);
router.get('/:id', getIssueById);
router.put('/:id', updateIssue);
router.delete('/:id', deleteIssue);

export default router;
