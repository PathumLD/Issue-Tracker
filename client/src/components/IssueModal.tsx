import { useState, useEffect } from 'react';
import type { Issue } from '../types';
import { IssueStatus, IssuePriority, IssueSeverity } from '../types';

interface IssueFormData {
    title: string;
    description: string;
    priority: IssuePriority;
    severity: IssueSeverity;
    status?: IssueStatus;
}

interface IssueModalProps {
    mode: 'create' | 'edit';
    issue?: Issue | null;
    onSubmit: (data: IssueFormData) => void;
    onClose: () => void;
}

export default function IssueModal({ mode, issue, onSubmit, onClose }: IssueModalProps) {
    const [formData, setFormData] = useState<IssueFormData>({
        title: '',
        description: '',
        priority: IssuePriority.MEDIUM,
        severity: IssueSeverity.MINOR,
    });

    useEffect(() => {
        if (mode === 'edit' && issue) {
            setFormData({
                title: issue.title,
                description: issue.description,
                priority: issue.priority,
                severity: issue.severity,
                status: issue.status,
            });
        } else {
            setFormData({
                title: '',
                description: '',
                priority: IssuePriority.MEDIUM,
                severity: IssueSeverity.MINOR,
            });
        }
    }, [mode, issue]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formData);
    };

    const inputClasses = "w-full px-4 py-3 bg-white border border-border rounded-xl text-text-primary placeholder-text-secondary text-sm transition-all duration-200 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent-light";
    const selectClasses = "w-full px-4 py-3 bg-white border border-border rounded-xl text-text-primary text-sm cursor-pointer transition-all duration-200 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent-light appearance-none";
    const labelClasses = "block text-sm font-medium text-text-secondary mb-1.5";

    return (
        <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in"
            onClick={onClose}
        >
            <div
                className="bg-white border border-border rounded-2xl p-7 w-[90%] max-w-xl max-h-[90vh] overflow-y-auto shadow-2xl animate-slide-up"
                onClick={(e) => e.stopPropagation()}
            >
                <h2 className="text-xl font-bold text-text-primary mb-6">
                    {mode === 'create' ? 'Create New Issue' : 'Edit Issue'}
                </h2>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className={labelClasses}>Title</label>
                        <input
                            type="text"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            required
                            placeholder="Enter issue title"
                            className={inputClasses}
                        />
                    </div>

                    <div>
                        <label className={labelClasses}>Description</label>
                        <textarea
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            required
                            placeholder="Describe the issue..."
                            rows={4}
                            className={`${inputClasses} resize-y`}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className={labelClasses}>Priority</label>
                            <select
                                value={formData.priority}
                                onChange={(e) => setFormData({ ...formData, priority: e.target.value as IssuePriority })}
                                className={selectClasses}
                            >
                                <option value={IssuePriority.HIGH}>High</option>
                                <option value={IssuePriority.MEDIUM}>Medium</option>
                                <option value={IssuePriority.LOW}>Low</option>
                            </select>
                        </div>

                        <div>
                            <label className={labelClasses}>Severity</label>
                            <select
                                value={formData.severity}
                                onChange={(e) => setFormData({ ...formData, severity: e.target.value as IssueSeverity })}
                                className={selectClasses}
                            >
                                <option value={IssueSeverity.CRITICAL}>Critical</option>
                                <option value={IssueSeverity.MAJOR}>Major</option>
                                <option value={IssueSeverity.MINOR}>Minor</option>
                            </select>
                        </div>
                    </div>

                    {mode === 'edit' && (
                        <div>
                            <label className={labelClasses}>Status</label>
                            <select
                                value={formData.status || IssueStatus.OPEN}
                                onChange={(e) => setFormData({ ...formData, status: e.target.value as IssueStatus })}
                                className={selectClasses}
                            >
                                <option value={IssueStatus.OPEN}>Open</option>
                                <option value={IssueStatus.IN_PROGRESS}>In Progress</option>
                                <option value={IssueStatus.RESOLVED}>Resolved</option>
                                <option value={IssueStatus.CLOSED}>Closed</option>
                            </select>
                        </div>
                    )}

                    <div className="flex gap-3 justify-end pt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-5 py-2.5 bg-white border border-border text-text-secondary rounded-xl text-sm font-medium hover:bg-slate-50 hover:text-text-primary transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-5 py-2.5 bg-accent text-white font-semibold rounded-xl text-sm transition-all duration-200 hover:bg-accent-hover shadow-sm"
                        >
                            {mode === 'create' ? 'Create Issue' : 'Update Issue'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
