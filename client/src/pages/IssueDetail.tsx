import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useIssueStore } from '../store/issueStore';
import { IssueStatus } from '../types';
import Badge from '../components/Badge';
import ConfirmDialog from '../components/ConfirmDialog';
import '../App.css';

export default function IssueDetail() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { currentIssue, loading, fetchIssueById, updateIssue } = useIssueStore();

    const [confirmDialog, setConfirmDialog] = useState<{
        show: boolean;
        title: string;
        message: string;
        confirmLabel: string;
        variant: 'danger' | 'warning' | 'success' | 'primary';
        onConfirm: () => void;
    } | null>(null);

    useEffect(() => {
        if (id) {
            fetchIssueById(id);
        }
    }, [id]);

    const handleStatusChange = (newStatus: IssueStatus) => {
        if (!id) return;
        const isResolve = newStatus === IssueStatus.RESOLVED;
        const isClose = newStatus === IssueStatus.CLOSED;
        const isInProgress = newStatus === IssueStatus.IN_PROGRESS;

        setConfirmDialog({
            show: true,
            title: isResolve ? 'Resolve Issue' : isClose ? 'Close Issue' : isInProgress ? 'Start Progress' : 'Change Status',
            message: isResolve
                ? 'Are you sure you want to mark this issue as resolved?'
                : isClose
                    ? 'Are you sure you want to close this issue? Closed issues are considered finalized.'
                    : isInProgress
                        ? 'Mark this issue as In Progress?'
                        : `Change status to "${newStatus}"?`,
            confirmLabel: isResolve ? 'Mark Resolved' : isClose ? 'Close Issue' : isInProgress ? 'Start Progress' : 'Confirm',
            variant: isResolve ? 'success' : isClose ? 'warning' : isInProgress ? 'primary' : 'success',
            onConfirm: async () => {
                try {
                    await updateIssue(id, { status: newStatus } as any);
                    await fetchIssueById(id);
                } catch (err) {
                    console.error('Failed to update status:', err);
                }
                setConfirmDialog(null);
            },
        });
    };

    if (loading) {
        return (
            <div className="auth-container">
                <div className="loading-container">
                    <div className="spinner"></div>
                </div>
            </div>
        );
    }

    if (!currentIssue) {
        return (
            <div className="auth-container">
                <div className="auth-card" style={{ textAlign: 'center' }}>
                    <h2>Issue not found</h2>
                    <button onClick={() => navigate('/dashboard')} className="btn btn-primary" style={{ marginTop: '1.5rem' }}>
                        Back to Dashboard
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="issue-detail-container">
            <div className="issue-detail-card">
                {/* Header */}
                <div className="issue-detail-header">
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="btn btn-secondary"
                        style={{ marginBottom: '1.5rem', padding: '0.5rem 1rem', fontSize: '0.85rem' }}
                    >
                        ← Back to Dashboard
                    </button>

                    <h1 className="issue-detail-title">{currentIssue.title}</h1>

                    <div className="issue-detail-badges">
                        <Badge type="status" value={currentIssue.status} />
                        <Badge type="priority" value={currentIssue.priority} />
                        <span className="badge" style={{
                            background: 'rgba(99, 102, 241, 0.15)',
                            color: '#818cf8',
                            border: '1px solid rgba(99, 102, 241, 0.2)',
                        }}>
                            {currentIssue.severity}
                        </span>
                    </div>
                </div>

                {/* Description */}
                <div className="issue-detail-section">
                    <h3>Description</h3>
                    <div className="issue-detail-description">
                        {currentIssue.description}
                    </div>
                </div>

                {/* Metadata */}
                <div className="issue-detail-meta">
                    <div className="meta-item">
                        <span className="meta-label">Created by</span>
                        <span className="meta-value">{currentIssue.createdBy?.name || 'Unknown'}</span>
                    </div>
                    <div className="meta-item">
                        <span className="meta-label">Created</span>
                        <span className="meta-value">{new Date(currentIssue.createdAt).toLocaleString()}</span>
                    </div>
                    <div className="meta-item">
                        <span className="meta-label">Last Updated</span>
                        <span className="meta-value">{new Date(currentIssue.updatedAt).toLocaleString()}</span>
                    </div>
                </div>

                {/* Actions */}
                <div className="issue-detail-actions">
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="btn btn-secondary"
                    >
                        Back
                    </button>
                    {currentIssue.status === IssueStatus.OPEN && (
                        <button
                            onClick={() => handleStatusChange(IssueStatus.IN_PROGRESS)}
                            className="btn"
                            style={{ background: 'rgba(251, 191, 36, 0.2)', color: '#fbbf24', border: '1px solid rgba(251, 191, 36, 0.3)' }}
                        >
                            → Start Progress
                        </button>
                    )}
                    {currentIssue.status !== IssueStatus.RESOLVED && currentIssue.status !== IssueStatus.CLOSED && (
                        <button
                            onClick={() => handleStatusChange(IssueStatus.RESOLVED)}
                            className="btn btn-success"
                        >
                            ✓ Mark Resolved
                        </button>
                    )}
                    {currentIssue.status !== IssueStatus.CLOSED && (
                        <button
                            onClick={() => handleStatusChange(IssueStatus.CLOSED)}
                            className="btn btn-secondary"
                        >
                            ✕ Close Issue
                        </button>
                    )}
                </div>
            </div>

            {/* Confirmation Dialog */}
            {confirmDialog?.show && (
                <ConfirmDialog
                    title={confirmDialog.title}
                    message={confirmDialog.message}
                    confirmLabel={confirmDialog.confirmLabel}
                    variant={confirmDialog.variant}
                    onConfirm={confirmDialog.onConfirm}
                    onCancel={() => setConfirmDialog(null)}
                />
            )}
        </div>
    );
}
