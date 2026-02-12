import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { useIssueStore } from '../store/issueStore';
import type { Issue } from '../types';
import { IssueStatus, IssuePriority, IssueSeverity } from '../types';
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
        deleteIssue
    } = useIssueStore();
    const navigate = useNavigate();

    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState<IssueStatus | ''>('');
    const [priorityFilter, setPriorityFilter] = useState<IssuePriority | ''>('');
    const [currentPage, setCurrentPage] = useState(1);
    const [showModal, setShowModal] = useState(false);
    const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
    const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
    const [issueToDelete, setIssueToDelete] = useState<string | null>(null);

    // Form state
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        priority: IssuePriority.MEDIUM,
        severity: IssueSeverity.MINOR
    });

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
            search: searchTerm || undefined
        });
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const openCreateModal = () => {
        setModalMode('create');
        setFormData({
            title: '',
            description: '',
            priority: IssuePriority.MEDIUM,
            severity: IssueSeverity.MINOR
        });
        setShowModal(true);
    };

    const openEditModal = (issue: Issue) => {
        setModalMode('edit');
        setSelectedIssue(issue);
        setFormData({
            title: issue.title,
            description: issue.description,
            priority: issue.priority,
            severity: issue.severity
        });
        setShowModal(true);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            if (modalMode === 'create') {
                await createIssue(formData);
            } else if (selectedIssue) {
                await updateIssue(selectedIssue._id, formData);
            }
            setShowModal(false);
            setSelectedIssue(null);
        } catch (err) {
            console.error('Failed to save issue:', err);
        }
    };

    const handleDelete = async () => {
        if (issueToDelete) {
            try {
                await deleteIssue(issueToDelete);
                setShowDeleteConfirm(false);
                setIssueToDelete(null);
            } catch (err) {
                console.error('Failed to delete issue:', err);
            }
        }
    };

    const confirmDelete = (id: string) => {
        setIssueToDelete(id);
        setShowDeleteConfirm(true);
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
        const rows = issues.map(issue => [
            issue.title,
            issue.description,
            issue.status,
            issue.priority,
            issue.severity,
            new Date(issue.createdAt).toLocaleDateString()
        ]);

        const csvContent = [
            headers.join(','),
            ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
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
                <div className="logo">🎯 IssueTracker</div>

                <div className="user-info">
                    <h3>{user?.name}</h3>
                    <p>{user?.email}</p>
                </div>

                <button onClick={handleLogout} className="btn btn-secondary" style={{ width: '100%' }}>
                    Logout
                </button>
            </div>

            <div className="main-content">
                <div className="dashboard-header">
                    <h1>Dashboard</h1>
                    <p>Track and manage your issues efficiently</p>
                </div>

                {/* Stats Cards */}
                {stats && (
                    <div className="stats-grid">
                        <div className="stat-card open">
                            <div className="stat-label">Open</div>
                            <div className="stat-value">{stats.Open}</div>
                        </div>
                        <div className="stat-card in-progress">
                            <div className="stat-label">In Progress</div>
                            <div className="stat-value">{stats['In Progress']}</div>
                        </div>
                        <div className="stat-card resolved">
                            <div className="stat-label">Resolved</div>
                            <div className="stat-value">{stats.Resolved}</div>
                        </div>
                    </div>
                )}

                {/* Issues Section */}
                <div className="issues-section">
                    <div className="issues-header">
                        <h2>All Issues</h2>

                        <div className="filters">
                            <div className="search-box">
                                <input
                                    type="text"
                                    placeholder="Search issues..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>

                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value as IssueStatus | '')}
                            >
                                <option value="">All Status</option>
                                <option value={IssueStatus.OPEN}>Open</option>
                                <option value={IssueStatus.IN_PROGRESS}>In Progress</option>
                                <option value={IssueStatus.RESOLVED}>Resolved</option>
                            </select>

                            <select
                                value={priorityFilter}
                                onChange={(e) => setPriorityFilter(e.target.value as IssuePriority | '')}
                            >
                                <option value="">All Priority</option>
                                <option value={IssuePriority.HIGH}>High</option>
                                <option value={IssuePriority.MEDIUM}>Medium</option>
                                <option value={IssuePriority.LOW}>Low</option>
                            </select>

                            <button onClick={openCreateModal} className="btn btn-primary">
                                + New Issue
                            </button>

                            <button onClick={exportCSV} className="btn btn-secondary">
                                📥 Export CSV
                            </button>

                            <button onClick={exportData} className="btn btn-secondary">
                                📥 Export JSON
                            </button>
                        </div>
                    </div>

                    {loading ? (
                        <div className="loading-container">
                            <div className="spinner"></div>
                        </div>
                    ) : issues.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '60px', color: 'rgba(255,255,255,0.5)' }}>
                            No issues found. Create your first issue!
                        </div>
                    ) : (
                        <>
                            <table className="issues-table">
                                <thead>
                                    <tr>
                                        <th>Title</th>
                                        <th>Status</th>
                                        <th>Priority</th>
                                        <th>Created</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {issues.map((issue) => (
                                        <tr key={issue._id}>
                                            <td>
                                                <strong>{issue.title}</strong>
                                                <br />
                                                <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.6)' }}>
                                                    {issue.description.substring(0, 60)}...
                                                </span>
                                            </td>
                                            <td>
                                                <span className={`badge status-${issue.status.toLowerCase().replace(' ', '-')}`}>
                                                    {issue.status}
                                                </span>
                                            </td>
                                            <td>
                                                <span className={`badge priority-${issue.priority.toLowerCase()}`}>
                                                    {issue.priority}
                                                </span>
                                            </td>
                                            <td>{new Date(issue.createdAt).toLocaleDateString()}</td>
                                            <td>
                                                <button
                                                    onClick={() => openEditModal(issue)}
                                                    className="btn btn-secondary"
                                                    style={{ marginRight: '8px', padding: '8px 12px' }}
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={() => confirmDelete(issue._id)}
                                                    className="btn btn-danger"
                                                    style={{ padding: '8px 12px' }}
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>

                            {pagination && pagination.pages > 1 && (
                                <div className="pagination">
                                    <button
                                        onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                        disabled={currentPage === 1}
                                    >
                                        Previous
                                    </button>
                                    <span>
                                        Page {currentPage} of {pagination.pages}
                                    </span>
                                    <button
                                        onClick={() => setCurrentPage(p => Math.min(pagination.pages, p + 1))}
                                        disabled={currentPage === pagination.pages}
                                    >
                                        Next
                                    </button>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>

            {/* Create/Edit Modal */}
            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <h2>{modalMode === 'create' ? 'Create New Issue' : 'Edit Issue'}</h2>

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
                                        resize: 'vertical'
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

                            {modalMode === 'edit' && (
                                <div className="form-group">
                                    <label>Status</label>
                                    <select
                                        value={(formData as any).status || IssueStatus.OPEN}
                                        onChange={(e) => setFormData({ ...formData, status: e.target.value } as any)}
                                    >
                                        <option value={IssueStatus.OPEN}>Open</option>
                                        <option value={IssueStatus.IN_PROGRESS}>In Progress</option>
                                        <option value={IssueStatus.RESOLVED}>Resolved</option>
                                    </select>
                                </div>
                            )}

                            <div className="modal-actions">
                                <button type="button" onClick={() => setShowModal(false)} className="btn btn-secondary">
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary">
                                    {modalMode === 'create' ? 'Create Issue' : 'Update Issue'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {showDeleteConfirm && (
                <div className="modal-overlay" onClick={() => setShowDeleteConfirm(false)}>
                    <div className="modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '400px' }}>
                        <h2>Confirm Delete</h2>
                        <p style={{ marginBottom: '24px', color: 'rgba(255,255,255,0.7)' }}>
                            Are you sure you want to delete this issue? This action cannot be undone.
                        </p>

                        <div className="modal-actions">
                            <button onClick={() => setShowDeleteConfirm(false)} className="btn btn-secondary">
                                Cancel
                            </button>
                            <button onClick={handleDelete} className="btn btn-danger">
                                Delete Issue
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
