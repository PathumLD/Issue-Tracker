import { Response } from 'express';
import Issue, { IssueStatus } from '../models/Issue';
import { AuthRequest } from '../middleware/auth';

export const createIssue = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { title, description, priority, severity } = req.body;

        if (!title || !description) {
            res.status(400).json({ message: 'Title and description are required' });
            return;
        }

        const issue = await Issue.create({
            title,
            description,
            priority,
            severity,
            createdBy: req.userId
        });

        res.status(201).json({
            message: 'Issue created successfully',
            issue
        });
    } catch (error) {
        console.error('Create issue error:', error);
        res.status(500).json({ message: 'Server error while creating issue' });
    }
};

export const getIssues = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const {
            page = '1',
            limit = '10',
            status,
            priority,
            search
        } = req.query;

        const pageNum = parseInt(page as string);
        const limitNum = parseInt(limit as string);
        const skip = (pageNum - 1) * limitNum;

        // Build filter query
        const filter: any = {};
        if (status) filter.status = status;
        if (priority) filter.priority = priority;
        if (search) {
            filter.$or = [
                { title: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } }
            ];
        }

        const issues = await Issue.find(filter)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limitNum)
            .populate('createdBy', 'name email');

        const total = await Issue.countDocuments(filter);

        res.json({
            issues,
            pagination: {
                total,
                page: pageNum,
                pages: Math.ceil(total / limitNum),
                limit: limitNum
            }
        });
    } catch (error) {
        console.error('Get issues error:', error);
        res.status(500).json({ message: 'Server error while fetching issues' });
    }
};

export const getIssueById = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const issue = await Issue.findById(req.params.id).populate('createdBy', 'name email');

        if (!issue) {
            res.status(404).json({ message: 'Issue not found' });
            return;
        }

        res.json({ issue });
    } catch (error) {
        console.error('Get issue error:', error);
        res.status(500).json({ message: 'Server error while fetching issue' });
    }
};

export const updateIssue = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { title, description, status, priority, severity } = req.body;

        const issue = await Issue.findByIdAndUpdate(
            req.params.id,
            { title, description, status, priority, severity },
            { new: true, runValidators: true }
        );

        if (!issue) {
            res.status(404).json({ message: 'Issue not found' });
            return;
        }

        res.json({
            message: 'Issue updated successfully',
            issue
        });
    } catch (error) {
        console.error('Update issue error:', error);
        res.status(500).json({ message: 'Server error while updating issue' });
    }
};

export const deleteIssue = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const issue = await Issue.findByIdAndDelete(req.params.id);

        if (!issue) {
            res.status(404).json({ message: 'Issue not found' });
            return;
        }

        res.json({ message: 'Issue deleted successfully' });
    } catch (error) {
        console.error('Delete issue error:', error);
        res.status(500).json({ message: 'Server error while deleting issue' });
    }
};

export const getIssueStats = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const stats = await Issue.aggregate([
            {
                $group: {
                    _id: '$status',
                    count: { $sum: 1 }
                }
            }
        ]);

        const formattedStats = {
            [IssueStatus.OPEN]: 0,
            [IssueStatus.IN_PROGRESS]: 0,
            [IssueStatus.RESOLVED]: 0,
            [IssueStatus.CLOSED]: 0
        };

        stats.forEach(stat => {
            formattedStats[stat._id as IssueStatus] = stat.count;
        });

        res.json({ stats: formattedStats });
    } catch (error) {
        console.error('Get stats error:', error);
        res.status(500).json({ message: 'Server error while fetching stats' });
    }
};
