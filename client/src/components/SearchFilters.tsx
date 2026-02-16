import { IssueStatus, IssuePriority } from '../types';

interface SearchFiltersProps {
    searchTerm: string;
    onSearchChange: (value: string) => void;
    statusFilter: IssueStatus | '';
    onStatusChange: (value: IssueStatus | '') => void;
    priorityFilter: IssuePriority | '';
    onPriorityChange: (value: IssuePriority | '') => void;
}

export default function SearchFilters({
    searchTerm,
    onSearchChange,
    statusFilter,
    onStatusChange,
    priorityFilter,
    onPriorityChange,
}: SearchFiltersProps) {
    const selectClasses = "px-3 py-2 bg-white border border-border rounded-lg text-text-primary text-sm cursor-pointer transition-all duration-200 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent appearance-none min-w-[130px] hover:border-slate-300";

    return (
        <>
            <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                    type="text"
                    placeholder="Search issues..."
                    value={searchTerm}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className="pl-9 pr-4 py-2 bg-white border border-border rounded-lg text-text-primary text-sm w-56 transition-all duration-200 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent focus:w-64 placeholder-text-secondary hover:border-slate-300"
                />
            </div>

            <select
                value={statusFilter}
                onChange={(e) => onStatusChange(e.target.value as IssueStatus | '')}
                className={selectClasses}
            >
                <option value="">All Status</option>
                <option value={IssueStatus.OPEN}>Open</option>
                <option value={IssueStatus.IN_PROGRESS}>In Progress</option>
                <option value={IssueStatus.RESOLVED}>Resolved</option>
                <option value={IssueStatus.CLOSED}>Closed</option>
            </select>

            <select
                value={priorityFilter}
                onChange={(e) => onPriorityChange(e.target.value as IssuePriority | '')}
                className={selectClasses}
            >
                <option value="">All Priority</option>
                <option value={IssuePriority.HIGH}>High</option>
                <option value={IssuePriority.MEDIUM}>Medium</option>
                <option value={IssuePriority.LOW}>Low</option>
            </select>
        </>
    );
}
