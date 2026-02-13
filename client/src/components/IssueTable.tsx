import type { Issue } from '../types';
import { IssueStatus } from '../types';
import Badge from './Badge';

interface IssueTableProps {
    issues: Issue[];
    onView: (issue: Issue) => void;
    onEdit: (issue: Issue) => void;
    onDelete: (id: string) => void;
    onStatusChange: (id: string, status: IssueStatus) => void;
}

export default function IssueTable({
    issues,
    onView,
    onEdit,
    onDelete,
    onStatusChange,
}: IssueTableProps) {
    if (issues.length === 0) {
        return (
            <div style={{ textAlign: 'center', padding: '60px', color: 'rgba(255,255,255,0.5)' }}>
                No issues found. Create your first issue!
            </div>
        );
    }

    return (
        <div style={{ overflowX: 'auto' }}>
            <table className="issues-table">
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Status</th>
                        <th>Priority</th>
                        <th>Created</th>
                        <th style={{ textAlign: 'right' }}>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {issues.map((issue) => (
                        <tr key={issue._id} onClick={() => onView(issue)}>
                            <td>
                                <strong style={{ color: 'var(--text-primary)' }}>
                                    {issue.title}
                                </strong>
                                <br />
                                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                                    {issue.description.substring(0, 60)}
                                    {issue.description.length > 60 ? '...' : ''}
                                </span>
                            </td>
                            <td>
                                <Badge type="status" value={issue.status} />
                            </td>
                            <td>
                                <Badge type="priority" value={issue.priority} />
                            </td>
                            <td>{new Date(issue.createdAt).toLocaleDateString()}</td>
                            <td>
                                <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }} onClick={(e) => e.stopPropagation()}>
                                    <button
                                        onClick={() => onEdit(issue)}
                                        className="btn btn-secondary btn-sm"
                                        title="Edit"
                                    >
                                        Edit
                                    </button>
                                    {issue.status === IssueStatus.OPEN && (
                                        <button
                                            onClick={() => onStatusChange(issue._id, IssueStatus.IN_PROGRESS)}
                                            className="btn btn-sm"
                                            style={{ background: 'rgba(251, 191, 36, 0.2)', color: '#fbbf24', border: '1px solid rgba(251, 191, 36, 0.3)' }}
                                            title="Start Progress"
                                        >
                                            →
                                        </button>
                                    )}
                                    {issue.status !== IssueStatus.RESOLVED && issue.status !== IssueStatus.CLOSED && (
                                        <button
                                            onClick={() => onStatusChange(issue._id, IssueStatus.RESOLVED)}
                                            className="btn btn-success btn-sm"
                                            title="Mark Resolved"
                                        >
                                            ✓
                                        </button>
                                    )}
                                    {issue.status !== IssueStatus.CLOSED && (
                                        <button
                                            onClick={() => onStatusChange(issue._id, IssueStatus.CLOSED)}
                                            className="btn btn-secondary btn-sm"
                                            title="Close Issue"
                                        >
                                            ✕
                                        </button>
                                    )}
                                    <button
                                        onClick={() => onDelete(issue._id)}
                                        className="btn btn-danger btn-sm"
                                        title="Delete"
                                    >
                                        🗑
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
