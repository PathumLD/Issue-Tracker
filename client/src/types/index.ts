export enum IssueStatus {
    OPEN = 'Open',
    IN_PROGRESS = 'In Progress',
    RESOLVED = 'Resolved'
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
}

export interface PaginationInfo {
    total: number;
    page: number;
    pages: number;
    limit: number;
}
