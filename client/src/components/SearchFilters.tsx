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
    return (
        <>
            <div className="search-box">
                <input
                    type="text"
                    placeholder="Search issues..."
                    value={searchTerm}
                    onChange={(e) => onSearchChange(e.target.value)}
                />
            </div>

            <select
                value={statusFilter}
                onChange={(e) => onStatusChange(e.target.value as IssueStatus | '')}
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
            >
                <option value="">All Priority</option>
                <option value={IssuePriority.HIGH}>High</option>
                <option value={IssuePriority.MEDIUM}>Medium</option>
                <option value={IssuePriority.LOW}>Low</option>
            </select>
        </>
    );
}
