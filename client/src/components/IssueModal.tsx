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

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                <h2>{mode === 'create' ? 'Create New Issue' : 'Edit Issue'}</h2>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Title</label>
                        <input
                            type="text"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            required
                            placeholder="Enter issue title"
                        />
                    </div>

                    <div className="form-group">
                        <label>Description</label>
                        <textarea
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            required
                            placeholder="Describe the issue..."
                            rows={4}
                            style={{
                                width: '100%',
                                padding: '14px 16px',
                                border: '1px solid rgba(255,255,255,0.1)',
                                borderRadius: '10px',
                                background: 'rgba(255,255,255,0.05)',
                                color: '#fff',
                                fontSize: '15px',
                                fontFamily: 'inherit',
                                resize: 'vertical',
                            }}
                        />
                    </div>

                    <div className="form-group">
                        <label>Priority</label>
                        <select
                            value={formData.priority}
                            onChange={(e) => setFormData({ ...formData, priority: e.target.value as IssuePriority })}
                        >
                            <option value={IssuePriority.HIGH}>High</option>
                            <option value={IssuePriority.MEDIUM}>Medium</option>
                            <option value={IssuePriority.LOW}>Low</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Severity</label>
                        <select
                            value={formData.severity}
                            onChange={(e) => setFormData({ ...formData, severity: e.target.value as IssueSeverity })}
                        >
                            <option value={IssueSeverity.CRITICAL}>Critical</option>
                            <option value={IssueSeverity.MAJOR}>Major</option>
                            <option value={IssueSeverity.MINOR}>Minor</option>
                        </select>
                    </div>

                    {mode === 'edit' && (
                        <div className="form-group">
                            <label>Status</label>
                            <select
                                value={formData.status || IssueStatus.OPEN}
                                onChange={(e) => setFormData({ ...formData, status: e.target.value as IssueStatus })}
                            >
                                <option value={IssueStatus.OPEN}>Open</option>
                                <option value={IssueStatus.IN_PROGRESS}>In Progress</option>
                                <option value={IssueStatus.RESOLVED}>Resolved</option>
                                <option value={IssueStatus.CLOSED}>Closed</option>
                            </select>
                        </div>
                    )}

                    <div className="modal-actions">
                        <button type="button" onClick={onClose} className="btn btn-secondary">
                            Cancel
                        </button>
                        <button type="submit" className="btn btn-primary">
                            {mode === 'create' ? 'Create Issue' : 'Update Issue'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
