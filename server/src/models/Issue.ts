import mongoose, { Document, Schema } from 'mongoose';

export enum IssueStatus {
    OPEN = 'Open',
    IN_PROGRESS = 'In Progress',
    RESOLVED = 'Resolved',
    CLOSED = 'Closed'
}

export enum IssuePriority {
    HIGH = 'High',
    MEDIUM = 'Medium',
    LOW = 'Low'
}

export enum IssueSeverity {
    CRITICAL = 'Critical',
    MAJOR = 'Major',
    MINOR = 'Minor'
}

export interface IIssue extends Document {
    title: string;
    description: string;
    status: IssueStatus;
    priority: IssuePriority;
    severity: IssueSeverity;
    createdBy: mongoose.Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
}

const issueSchema = new Schema<IIssue>(
    {
        title: {
            type: String,
            required: [true, 'Title is required'],
            trim: true,
            maxlength: [200, 'Title cannot exceed 200 characters']
        },
        description: {
            type: String,
            required: [true, 'Description is required'],
            trim: true
        },
        status: {
            type: String,
            enum: Object.values(IssueStatus),
            default: IssueStatus.OPEN
        },
        priority: {
            type: String,
            enum: Object.values(IssuePriority),
            default: IssuePriority.MEDIUM
        },
        severity: {
            type: String,
            enum: Object.values(IssueSeverity),
            default: IssueSeverity.MINOR
        },
        createdBy: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true
        }
    },
    {
        timestamps: true
    }
);

// Index for better query performance
issueSchema.index({ status: 1, priority: 1, createdAt: -1 });

export default mongoose.model<IIssue>('Issue', issueSchema);
