import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useIssueStore } from '../store/issueStore';
import { IssueStatus } from '../types';
import Badge from '../components/Badge';
import ConfirmDialog from '../components/ConfirmDialog';
import IssueModal from '../components/IssueModal';

export default function IssueDetail() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { currentIssue, fetchIssueById, updateIssue, deleteIssue, loading } = useIssueStore();

    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [deleteDialog, setDeleteDialog] = useState(false);
    const [statusDialog, setStatusDialog] = useState<{ isOpen: boolean; newStatus: IssueStatus | null }>({
        isOpen: false,
        newStatus: null
    });

    useEffect(() => {
        if (id) {
            fetchIssueById(id);
        }
    }, [id, fetchIssueById]);

    if (loading) {
        return (
            <div className="min-h-screen bg-surface-primary flex items-center justify-center">
                <div className="w-10 h-10 border-4 border-slate-200 border-t-accent rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!currentIssue) {
        return (
            <div className="min-h-screen bg-surface-primary flex flex-col items-center justify-center">
                <h2 className="text-xl font-bold text-text-primary mb-2">Issue not found</h2>
                <button
                    onClick={() => navigate('/dashboard')}
                    className="text-accent hover:text-accent-hover font-medium"
                >
                    ← Back to Dashboard
                </button>
            </div>
        );
    }

    const handleDelete = async () => {
        if (currentIssue?._id) {
            await deleteIssue(currentIssue._id);
            navigate('/dashboard');
        }
    };

    const handleStatusChange = async () => {
        if (currentIssue?._id && statusDialog.newStatus) {
            await updateIssue(currentIssue._id, { status: statusDialog.newStatus });
            setStatusDialog({ isOpen: false, newStatus: null });
            // Issue will be updated via store optimization or re-fetch
            fetchIssueById(currentIssue._id);
        }
    };

    return (
        <div className="min-h-screen bg-surface-primary p-6 flex justify-center">
            <div className="w-full max-w-4xl animate-slide-up">
                {/* Header */}
                <div className="mb-6 flex items-center justify-between">
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="flex items-center text-text-secondary hover:text-text-primary transition-colors text-sm font-medium"
                    >
                        <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Back to Dashboard
                    </button>
                    <div className="flex gap-2">
                        <button
                            onClick={() => setIsEditModalOpen(true)}
                            className="px-4 py-2 bg-white border border-border text-text-primary hover:bg-slate-50 rounded-lg text-sm font-medium transition-colors shadow-sm"
                        >
                            Edit Issue
                        </button>
                        <button
                            onClick={() => setDeleteDialog(true)}
                            className="px-4 py-2 bg-white border border-red-200 text-danger hover:bg-red-50 rounded-lg text-sm font-medium transition-colors shadow-sm"
                        >
                            Delete
                        </button>
                    </div>
                </div>

                {/* Main Card */}
                <div className="bg-surface-secondary border border-border rounded-xl shadow-sm overflow-hidden">
                    {/* Title Header */}
                    <div className="p-8 border-b border-border bg-slate-50/50">
                        <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                            <h1 className="text-2xl font-bold text-text-primary leading-tight">
                                {currentIssue.title}
                            </h1>
                            <div className="flex gap-2">
                                <Badge type="status" value={currentIssue.status} />
                                <Badge type="priority" value={currentIssue.priority} />
                            </div>
                        </div>
                        <div className="text-sm text-text-secondary flex items-center gap-4">
                            <span>Created {new Date(currentIssue.createdAt).toLocaleDateString()}</span>
                            <span>•</span>
                            <span>ID: {currentIssue._id}</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-border">
                        {/* Description Column */}
                        <div className="lg:col-span-2 p-8">
                            <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-4">
                                Description
                            </h3>
                            <div className="prose prose-slate max-w-none text-text-primary whitespace-pre-wrap">
                                {currentIssue.description}
                            </div>
                        </div>

                        {/* Metadata Column */}
                        <div className="p-8 bg-slate-50/30">
                            <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-6">
                                Details
                            </h3>

                            <div className="space-y-6">
                                <div>
                                    <label className="text-xs text-text-secondary block mb-1">Status</label>
                                    <div className="flex items-center gap-2">
                                        <Badge type="status" value={currentIssue.status} />
                                    </div>
                                </div>

                                <div>
                                    <label className="text-xs text-text-secondary block mb-1">Priority</label>
                                    <div className="flex items-center gap-2">
                                        <Badge type="priority" value={currentIssue.priority} />
                                    </div>
                                </div>

                                <div>
                                    <label className="text-xs text-text-secondary block mb-1">Severity</label>
                                    <span className="text-sm font-medium text-text-primary capitalize">
                                        {currentIssue.severity}
                                    </span>
                                </div>
                            </div>

                            <div className="mt-10 pt-6 border-t border-border">
                                <h4 className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-3">
                                    Actions
                                </h4>
                                <div className="space-y-2">
                                    {currentIssue.status === IssueStatus.OPEN && (
                                        <button
                                            onClick={() => setStatusDialog({ isOpen: true, newStatus: IssueStatus.IN_PROGRESS })}
                                            className="w-full py-2 px-3 bg-amber-50 text-amber-600 border border-amber-200 rounded-lg text-sm font-medium hover:bg-amber-100 transition-colors text-left flex items-center"
                                        >
                                            <span className="mr-2">→</span> Start Progress
                                        </button>
                                    )}
                                    {currentIssue.status !== IssueStatus.RESOLVED && currentIssue.status !== IssueStatus.CLOSED && (
                                        <button
                                            onClick={() => setStatusDialog({ isOpen: true, newStatus: IssueStatus.RESOLVED })}
                                            className="w-full py-2 px-3 bg-emerald-50 text-emerald-600 border border-emerald-200 rounded-lg text-sm font-medium hover:bg-emerald-100 transition-colors text-left flex items-center"
                                        >
                                            <span className="mr-2">✓</span> Mark Resolved
                                        </button>
                                    )}
                                    {currentIssue.status !== IssueStatus.CLOSED && (
                                        <button
                                            onClick={() => setStatusDialog({ isOpen: true, newStatus: IssueStatus.CLOSED })}
                                            className="w-full py-2 px-3 bg-slate-100 text-slate-600 border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-200 transition-colors text-left flex items-center"
                                        >
                                            <span className="mr-2">✕</span> Close Issue
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Modals */}
            {isEditModalOpen && (
                <IssueModal
                    mode="edit"
                    issue={currentIssue}
                    onSubmit={async (data) => {
                        await updateIssue(currentIssue._id, data);
                        setIsEditModalOpen(false);
                        fetchIssueById(currentIssue._id);
                    }}
                    onClose={() => setIsEditModalOpen(false)}
                />
            )}

            {deleteDialog && (
                <ConfirmDialog
                    title="Delete Issue"
                    message="Are you sure you want to delete this issue? This action cannot be undone."
                    confirmLabel="Delete Issue"
                    variant="danger"
                    onConfirm={handleDelete}
                    onCancel={() => setDeleteDialog(false)}
                />
            )}

            {statusDialog.isOpen && (
                <ConfirmDialog
                    title="Update Status"
                    message={`Are you sure you want to change the status to ${statusDialog.newStatus}?`}
                    confirmLabel="Update"
                    variant={statusDialog.newStatus === IssueStatus.IN_PROGRESS ? "warning" : "success"}
                    onConfirm={handleStatusChange}
                    onCancel={() => setStatusDialog({ isOpen: false, newStatus: null })}
                />
            )}
        </div>
    );
}
