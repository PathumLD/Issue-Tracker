import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { useIssueStore } from '../store/issueStore';
import type { Issue } from '../types';
import { IssueStatus, IssuePriority } from '../types';
import StatsCard from '../components/StatsCard';
import SearchFilters from '../components/SearchFilters';
import IssueTable from '../components/IssueTable';
import IssueModal from '../components/IssueModal';
import ConfirmDialog from '../components/ConfirmDialog';
import PaginationControls from '../components/PaginationControls';
import '../App.css';

export default function Dashboard() {
    const { user, logout } = useAuthStore();
    const {
        issues,
        stats,
        pagination,
        loading,
        fetchIssues,
        fetchStats,
        createIssue,
        updateIssue,
        deleteIssue,
    } = useIssueStore();
    const navigate = useNavigate();

    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState<IssueStatus | ''>('');
    const [priorityFilter, setPriorityFilter] = useState<IssuePriority | ''>('');
    const [currentPage, setCurrentPage] = useState(1);

    // Modal state
    const [showModal, setShowModal] = useState(false);
    const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
    const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);

    // Confirm dialog state
    const [confirmDialog, setConfirmDialog] = useState<{
        show: boolean;
        title: string;
        message: string;
        confirmLabel: string;
        variant: 'danger' | 'warning' | 'success' | 'primary';
        onConfirm: () => void;
    } | null>(null);

    // Debounced search
    useEffect(() => {
        const timer = setTimeout(() => {
            loadIssues();
        }, 500);
        return () => clearTimeout(timer);
    }, [searchTerm, statusFilter, priorityFilter, currentPage]);

    useEffect(() => {
        fetchStats();
    }, []);

    const loadIssues = () => {
        fetchIssues({
            page: currentPage,
            limit: 10,
            status: statusFilter || undefined,
            priority: priorityFilter || undefined,
            search: searchTerm || undefined,
        });
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const openCreateModal = () => {
        setModalMode('create');
        setSelectedIssue(null);
        setShowModal(true);
    };

    const openEditModal = (issue: Issue) => {
        setModalMode('edit');
        setSelectedIssue(issue);
        setShowModal(true);
    };

    const handleModalSubmit = async (data: any) => {
        try {
            if (modalMode === 'create') {
                await createIssue(data);
            } else if (selectedIssue) {
                await updateIssue(selectedIssue._id, data);
            }
            setShowModal(false);
            setSelectedIssue(null);
        } catch (err) {
            console.error('Failed to save issue:', err);
        }
    };

    const handleView = (issue: Issue) => {
        navigate(`/issues/${issue._id}`);
    };

    const handleDeleteRequest = (id: string) => {
        setConfirmDialog({
            show: true,
            title: 'Confirm Delete',
            message: 'Are you sure you want to delete this issue? This action cannot be undone.',
            confirmLabel: 'Delete Issue',
            variant: 'danger',
            onConfirm: async () => {
                try {
                    await deleteIssue(id);
                } catch (err) {
                    console.error('Failed to delete issue:', err);
                }
                setConfirmDialog(null);
            },
        });
    };

    const handleStatusChange = (id: string, newStatus: IssueStatus) => {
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
                } catch (err) {
                    console.error('Failed to update status:', err);
                }
                setConfirmDialog(null);
            },
        });
    };

    const exportData = () => {
        const dataStr = JSON.stringify(issues, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `issues-${new Date().toISOString()}.json`;
        link.click();
    };

    const exportCSV = () => {
        const headers = ['Title', 'Description', 'Status', 'Priority', 'Severity', 'Created'];
        const rows = issues.map((issue) => [
            issue.title,
            issue.description,
            issue.status,
            issue.priority,
            issue.severity,
            new Date(issue.createdAt).toLocaleDateString(),
        ]);

        const csvContent = [
            headers.join(','),
            ...rows.map((row) => row.map((cell) => `"${cell}"`).join(',')),
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `issues-${new Date().toISOString()}.csv`;
        link.click();
    };

    return (
        <div className="dashboard">
            <div className="sidebar">
                <div className="logo">
                    <span>🎯</span> IssueTracker
                </div>

                <div className="user-info">
                    <h3>{user?.name}</h3>
                    <p>{user?.email}</p>
                </div>

                <div style={{ marginTop: 'auto' }}>
                    <button onClick={handleLogout} className="btn btn-secondary" style={{ width: '100%' }}>
                        Logout
                    </button>
                </div>
            </div>

            <div className="main-content">
                <div className="dashboard-header">
                    <h1>Dashboard</h1>
                    <p>Track and manage your issues efficiently</p>
                </div>

                {/* Stats Cards */}
                {stats && <StatsCard stats={stats} />}

                {/* Issues Section */}
                <div className="issues-section">
                    <div className="issues-header">
                        <h2>All Issues</h2>

                        <div className="filters">
                            <SearchFilters
                                searchTerm={searchTerm}
                                onSearchChange={setSearchTerm}
                                statusFilter={statusFilter}
                                onStatusChange={setStatusFilter}
                                priorityFilter={priorityFilter}
                                onPriorityChange={setPriorityFilter}
                            />

                            <div style={{ display: 'flex', gap: '0.75rem', marginLeft: 'auto' }}>
                                <button onClick={openCreateModal} className="btn btn-primary">
                                    + New Issue
                                </button>

                                <button onClick={exportCSV} className="btn btn-secondary">
                                    CSV
                                </button>

                                <button onClick={exportData} className="btn btn-secondary">
                                    JSON
                                </button>
                            </div>
                        </div>
                    </div>

                    {loading ? (
                        <div className="loading-container">
                            <div className="spinner"></div>
                        </div>
                    ) : (
                        <>
                            <IssueTable
                                issues={issues}
                                onView={handleView}
                                onEdit={openEditModal}
                                onDelete={handleDeleteRequest}
                                onStatusChange={handleStatusChange}
                            />

                            {pagination && (
                                <PaginationControls
                                    currentPage={currentPage}
                                    totalPages={pagination.pages}
                                    onPageChange={setCurrentPage}
                                />
                            )}
                        </>
                    )}
                </div>
            </div>

            {/* Create/Edit Modal */}
            {showModal && (
                <IssueModal
                    mode={modalMode}
                    issue={selectedIssue}
                    onSubmit={handleModalSubmit}
                    onClose={() => setShowModal(false)}
                />
            )}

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
