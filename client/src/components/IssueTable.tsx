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
            <div className="text-center py-16">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 flex items-center justify-center">
                    <svg className="w-8 h-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
                </div>
                <p className="text-text-secondary text-sm">No issues found. Create your first issue!</p>
            </div>
        );
    }

    return (
        <div className="overflow-x-auto">
            <table className="w-full border-collapse">
                <thead className="bg-slate-50">
                    <tr>
                        <th className="text-left px-5 py-3 text-xs font-semibold text-text-secondary uppercase tracking-widest border-b border-border">
                            Title
                        </th>
                        <th className="text-left px-5 py-3 text-xs font-semibold text-text-secondary uppercase tracking-widest border-b border-border">
                            Status
                        </th>
                        <th className="text-left px-5 py-3 text-xs font-semibold text-text-secondary uppercase tracking-widest border-b border-border">
                            Priority
                        </th>
                        <th className="text-left px-5 py-3 text-xs font-semibold text-text-secondary uppercase tracking-widest border-b border-border">
                            Created
                        </th>
                        <th className="text-right px-5 py-3 text-xs font-semibold text-text-secondary uppercase tracking-widest border-b border-border">
                            Actions
                        </th>
                    </tr>
                </thead>
                <tbody className="bg-white">
                    {issues.map((issue) => (
                        <tr
                            key={issue._id}
                            onClick={() => onView(issue)}
                            className="cursor-pointer transition-colors hover:bg-slate-50 group border-b border-slate-100 last:border-none"
                        >
                            <td className="px-5 py-4">
                                <span className="font-medium text-text-primary text-sm group-hover:text-accent transition-colors">
                                    {issue.title}
                                </span>
                                <br />
                                <span className="text-xs text-text-secondary leading-snug">
                                    {issue.description.substring(0, 60)}
                                    {issue.description.length > 60 ? '...' : ''}
                                </span>
                            </td>
                            <td className="px-5 py-4">
                                <Badge type="status" value={issue.status} />
                            </td>
                            <td className="px-5 py-4">
                                <Badge type="priority" value={issue.priority} />
                            </td>
                            <td className="px-5 py-4 text-sm text-text-secondary">
                                {new Date(issue.createdAt).toLocaleDateString()}
                            </td>
                            <td className="px-5 py-4">
                                <div className="flex gap-2 justify-end" onClick={(e) => e.stopPropagation()}>
                                    <button
                                        onClick={() => onEdit(issue)}
                                        className="px-2.5 py-1.5 bg-white border border-border text-text-secondary rounded-md text-xs font-medium hover:bg-slate-50 hover:text-text-primary transition-colors shadow-sm"
                                        title="Edit"
                                    >
                                        Edit
                                    </button>
                                    {issue.status === IssueStatus.OPEN && (
                                        <button
                                            onClick={() => onStatusChange(issue._id, IssueStatus.IN_PROGRESS)}
                                            className="px-2.5 py-1.5 bg-amber-50 border border-amber-200 text-amber-600 rounded-md text-xs font-medium hover:bg-amber-100 transition-colors"
                                            title="Start Progress"
                                        >
                                            →
                                        </button>
                                    )}
                                    {issue.status !== IssueStatus.RESOLVED && issue.status !== IssueStatus.CLOSED && (
                                        <button
                                            onClick={() => onStatusChange(issue._id, IssueStatus.RESOLVED)}
                                            className="px-2.5 py-1.5 bg-emerald-50 border border-emerald-200 text-emerald-600 rounded-md text-xs font-medium hover:bg-emerald-100 transition-colors"
                                            title="Mark Resolved"
                                        >
                                            ✓
                                        </button>
                                    )}
                                    {issue.status !== IssueStatus.CLOSED && (
                                        <button
                                            onClick={() => onStatusChange(issue._id, IssueStatus.CLOSED)}
                                            className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 text-slate-500 rounded-md text-xs font-medium hover:bg-slate-100 transition-colors"
                                            title="Close Issue"
                                        >
                                            ✕
                                        </button>
                                    )}
                                    <button
                                        onClick={() => onDelete(issue._id)}
                                        className="px-2.5 py-1.5 bg-red-50 border border-red-200 text-red-500 rounded-md text-xs font-medium hover:bg-red-100 transition-colors"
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
