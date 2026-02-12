import { create } from 'zustand';
import api from '../lib/api';
import type { Issue, IssueStats, PaginationInfo } from '../types';
import { IssueStatus, IssuePriority } from '../types';

interface IssueState {
    issues: Issue[];
    currentIssue: Issue | null;
    stats: IssueStats | null;
    pagination: PaginationInfo | null;
    loading: boolean;
    error: string | null;
    fetchIssues: (params?: {
        page?: number;
        limit?: number;
        status?: IssueStatus;
        priority?: IssuePriority;
        search?: string;
    }) => Promise<void>;
    fetchIssueById: (id: string) => Promise<void>;
    createIssue: (data: {
        title: string;
        description: string;
        priority?: IssuePriority;
        severity?: string;
    }) => Promise<void>;
    updateIssue: (id: string, data: Partial<Issue>) => Promise<void>;
    deleteIssue: (id: string) => Promise<void>;
    fetchStats: () => Promise<void>;
    clearError: () => void;
}

export const useIssueStore = create<IssueState>((set, get) => ({
    issues: [],
    currentIssue: null,
    stats: null,
    pagination: null,
    loading: false,
    error: null,

    fetchIssues: async (params = {}) => {
        set({ loading: true, error: null });
        try {
            const response = await api.get('/issues', { params });
            set({
                issues: response.data.issues,
                pagination: response.data.pagination,
                loading: false
            });
        } catch (error: any) {
            set({
                error: error.response?.data?.message || 'Failed to fetch issues',
                loading: false
            });
        }
    },

    fetchIssueById: async (id: string) => {
        set({ loading: true, error: null });
        try {
            const response = await api.get(`/issues/${id}`);
            set({
                currentIssue: response.data.issue,
                loading: false
            });
        } catch (error: any) {
            set({
                error: error.response?.data?.message || 'Failed to fetch issue',
                loading: false
            });
        }
    },

    createIssue: async (data) => {
        set({ loading: true, error: null });
        try {
            await api.post('/issues', data);
            await get().fetchIssues();
            await get().fetchStats();
            set({ loading: false });
        } catch (error: any) {
            set({
                error: error.response?.data?.message || 'Failed to create issue',
                loading: false
            });
            throw error;
        }
    },

    updateIssue: async (id: string, data) => {
        set({ loading: true, error: null });
        try {
            await api.put(`/issues/${id}`, data);
            await get().fetchIssues();
            await get().fetchStats();
            set({ loading: false });
        } catch (error: any) {
            set({
                error: error.response?.data?.message || 'Failed to update issue',
                loading: false
            });
            throw error;
        }
    },

    deleteIssue: async (id: string) => {
        set({ loading: true, error: null });
        try {
            await api.delete(`/issues/${id}`);
            await get().fetchIssues();
            await get().fetchStats();
            set({ loading: false });
        } catch (error: any) {
            set({
                error: error.response?.data?.message || 'Failed to delete issue',
                loading: false
            });
            throw error;
        }
    },

    fetchStats: async () => {
        try {
            const response = await api.get('/issues/stats');
            set({ stats: response.data.stats });
        } catch (error: any) {
            console.error('Failed to fetch stats:', error);
        }
    },

    clearError: () => set({ error: null })
}));
