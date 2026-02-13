export const IssueStatus = {
    OPEN: 'Open',
    IN_PROGRESS: 'In Progress',
    RESOLVED: 'Resolved',
    CLOSED: 'Closed'
} as const;

export type IssueStatus = typeof IssueStatus[keyof typeof IssueStatus];

export const IssuePriority = {
    HIGH: 'High',
    MEDIUM: 'Medium',
    LOW: 'Low'
} as const;

export type IssuePriority = typeof IssuePriority[keyof typeof IssuePriority];

export const IssueSeverity = {
    CRITICAL: 'Critical',
    MAJOR: 'Major',
    MINOR: 'Minor'
} as const;

export type IssueSeverity = typeof IssueSeverity[keyof typeof IssueSeverity];

export interface User {
    id: string;
    email: string;
    name: string;
}

export interface Issue {
    _id: string;
    title: string;
    description: string;
    status: IssueStatus;
    priority: IssuePriority;
    severity: IssueSeverity;
    createdBy: User;
    createdAt: string;
    updatedAt: string;
}

export interface IssueStats {
    [IssueStatus.OPEN]: number;
    [IssueStatus.IN_PROGRESS]: number;
    [IssueStatus.RESOLVED]: number;
    [IssueStatus.CLOSED]: number;
}

export interface PaginationInfo {
    total: number;
    page: number;
    pages: number;
    limit: number;
}
