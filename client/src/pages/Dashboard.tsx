import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { useIssueStore } from '../store/issueStore';
import StatsCard from '../components/StatsCard';
import SearchFilters from '../components/SearchFilters';
import IssueTable from '../components/IssueTable';
import IssueModal from '../components/IssueModal';
import ConfirmDialog from '../components/ConfirmDialog';
import PaginationControls from '../components/PaginationControls';
import { IssueStatus, IssuePriority } from '../types';
import type { Issue } from '../types';

export default function Dashboard() {
    const navigate = useNavigate();
    const { user, logout } = useAuthStore();
    const {
        issues,
        stats,
        loading,
        createIssue,
        updateIssue,
        deleteIssue,
        fetchStats,
        pagination,
        fetchIssues
    } = useIssueStore();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
    const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);
    const [deleteDialog, setDeleteDialog] = useState<{ isOpen: boolean; issueId: string | null }>({
        isOpen: false,
        issueId: null,
    });
    const [statusConfirm, setStatusConfirm] = useState<{ isOpen: boolean; issueId: string | null; newStatus: IssueStatus | null }>({
        isOpen: false,
        issueId: null,
        newStatus: null,
    });

    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState<IssueStatus | ''>('');
    const [priorityFilter, setPriorityFilter] = useState<IssuePriority | ''>('');
    const [page, setPage] = useState(1);

    // Initial fetch
    useEffect(() => {
        fetchIssues({ page: 1, limit: 10 });
        fetchStats();
    }, []);

    // Handle search/filter changes
    const handleSearch = (term: string) => {
        setSearchTerm(term);
        setPage(1);
        fetchIssues({
            search: term,
            status: statusFilter || undefined,
            priority: priorityFilter || undefined,
            page: 1,
            limit: 10
        });
    };

    const handleFilterChange = (status: IssueStatus | '', priority: IssuePriority | '') => {
        setStatusFilter(status);
        setPriorityFilter(priority);
        setPage(1);
        fetchIssues({
            search: searchTerm,
            status: status || undefined,
            priority: priority || undefined,
            page: 1,
            limit: 10
        });
    };

    const handlePageChange = (newPage: number) => {
        setPage(newPage);
        fetchIssues({
            search: searchTerm,
            status: statusFilter || undefined,
            priority: priorityFilter || undefined,
            page: newPage,
            limit: 10
        });
    };

    const handleCreateIssue = async (data: any) => {
        await createIssue(data);
        setIsModalOpen(false);
        fetchStats();
    };

    const handleUpdateIssue = async (data: any) => {
        if (selectedIssue) {
            await updateIssue(selectedIssue._id, data);
            setIsModalOpen(false);
            setSelectedIssue(null);
            fetchStats();
        }
    };

    const handleDeleteClick = (id: string) => {
        setDeleteDialog({ isOpen: true, issueId: id });
    };

    const confirmDelete = async () => {
        if (deleteDialog.issueId) {
            await deleteIssue(deleteDialog.issueId);
            setDeleteDialog({ isOpen: false, issueId: null });
            fetchStats();
        }
    };

    const handleStatusChangeClick = (id: string, newStatus: IssueStatus) => {
        setStatusConfirm({ isOpen: true, issueId: id, newStatus });
    };

    const confirmStatusChange = async () => {
        if (statusConfirm.issueId && statusConfirm.newStatus) {
            await updateIssue(statusConfirm.issueId, { status: statusConfirm.newStatus });
            setStatusConfirm({ isOpen: false, issueId: null, newStatus: null });
            fetchStats();
        }
    };

    const openCreateModal = () => {
        setModalMode('create');
        setSelectedIssue(null);
        setIsModalOpen(true);
    };

    const openEditModal = (issue: Issue) => {
        setModalMode('edit');
        setSelectedIssue(issue);
        setIsModalOpen(true);
    };

    return (
        <div className="min-h-screen bg-surface-primary flex">
            {/* Sidebar */}
            <aside className="w-64 bg-surface-secondary border-r border-border flex flex-col fixed inset-y-0 z-10">
                <div className="p-6 border-b border-border">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-accent text-white flex items-center justify-center font-bold">
                            IT
                        </div>
                        <span className="font-bold text-text-primary text-lg tracking-tight">IssueTracker</span>
                    </div>
                </div>

                <div className="p-4">
                    <div className="px-3 py-2 bg-surface-tertiary rounded-lg border border-border mb-6">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-accent-light text-accent flex items-center justify-center text-sm font-semibold">
                                {user?.name?.charAt(0) || 'U'}
                            </div>
                            <div className="overflow-hidden">
                                <p className="text-sm font-medium text-text-primary truncate">{user?.name}</p>
                                <p className="text-xs text-text-secondary truncate">{user?.email}</p>
                            </div>
                        </div>
                    </div>

                    <nav className="space-y-1">
                        <a href="#" className="flex items-center gap-3 px-3 py-2.5 bg-accent/5 text-accent rounded-lg text-sm font-medium">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                            </svg>
                            Dashboard
                        </a>
                    </nav>
                </div>

                <div className="mt-auto p-4 border-t border-border">
                    <button
                        onClick={logout}
                        className="flex items-center gap-3 px-3 py-2.5 text-text-secondary hover:text-danger hover:bg-danger-bg rounded-lg text-sm font-medium w-full transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                        Sign Out
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 ml-64 p-8">
                <header className="mb-8">
                    <h1 className="text-2xl font-bold text-text-primary mb-1">Dashboard</h1>
                    <p className="text-text-secondary text-sm">Track and manage your issues efficiently</p>
                </header>

                {/* Stats Cards */}
                {stats && <StatsCard stats={stats} />}

                {/* Issues Section */}
                <div className="bg-surface-secondary border border-border rounded-xl shadow-sm overflow-hidden">
                    <div className="p-5 border-b border-border flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <h2 className="text-lg font-semibold text-text-primary">All Issues</h2>
                        <div className="flex flex-wrap items-center gap-3">
                            <SearchFilters
                                searchTerm={searchTerm}
                                onSearchChange={handleSearch}
                                statusFilter={statusFilter}
                                onStatusChange={(val) => handleFilterChange(val, priorityFilter)}
                                priorityFilter={priorityFilter}
                                onPriorityChange={(val) => handleFilterChange(statusFilter, val)}
                            />
                            <button
                                onClick={openCreateModal}
                                className="px-4 py-2 bg-accent text-white hover:bg-accent-hover rounded-lg text-sm font-medium transition-colors shadow-sm flex items-center gap-2"
                            >
                                <span>+</span> New Issue
                            </button>
                            <div className="flex gap-2">
                                <button className="px-3 py-2 bg-surface-tertiary border border-border text-text-secondary hover:text-text-primary hover:bg-slate-200 rounded-lg text-xs font-medium transition-colors">CSV</button>
                                <button className="px-3 py-2 bg-surface-tertiary border border-border text-text-secondary hover:text-text-primary hover:bg-slate-200 rounded-lg text-xs font-medium transition-colors">JSON</button>
                            </div>
                        </div>
                    </div>

                    {loading ? (
                        <div className="p-12 flex justify-center">
                            <div className="w-8 h-8 border-4 border-slate-200 border-t-accent rounded-full animate-spin"></div>
                        </div>
                    ) : (
                        <>
                            <IssueTable
                                issues={issues || []}
                                onView={(issue) => navigate(`/issues/${issue._id}`)}
                                onEdit={openEditModal}
                                onDelete={handleDeleteClick}
                                onStatusChange={handleStatusChangeClick}
                            />
                            <div className="px-5 pb-5">
                                {/* Pagination */}
                                {pagination && (

                                    <PaginationControls
                                        currentPage={pagination.page}
                                        totalPages={pagination.pages}
                                        onPageChange={handlePageChange}
                                    />
                                )}
                            </div>
                        </>
                    )}
                </div>
            </main>

            {/* Modals */}
            {isModalOpen && (
                <IssueModal
                    mode={modalMode}
                    issue={selectedIssue}
                    onSubmit={modalMode === 'create' ? handleCreateIssue : handleUpdateIssue}
                    onClose={() => setIsModalOpen(false)}
                />
            )}

            {deleteDialog.isOpen && (
                <ConfirmDialog
                    title="Delete Issue"
                    message="Are you sure you want to delete this issue? This action cannot be undone."
                    confirmLabel="Delete"
                    variant="danger"
                    onConfirm={confirmDelete}
                    onCancel={() => setDeleteDialog({ isOpen: false, issueId: null })}
                />
            )}

            {statusConfirm.isOpen && (
                <ConfirmDialog
                    title="Update Status"
                    message={`Are you sure you want to change the status to ${statusConfirm.newStatus}?`}
                    confirmLabel="Update"
                    variant={statusConfirm.newStatus === IssueStatus.IN_PROGRESS ? "warning" : "success"}
                    onConfirm={confirmStatusChange}
                    onCancel={() => setStatusConfirm({ isOpen: false, issueId: null, newStatus: null })}
                />
            )}
        </div>
    );
}
