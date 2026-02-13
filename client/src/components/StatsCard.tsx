import type { IssueStats } from '../types';
import { IssueStatus } from '../types';

interface StatsCardProps {
    stats: IssueStats;
}

export default function StatsCard({ stats }: StatsCardProps) {
    const cards = [
        { label: 'Open', value: stats[IssueStatus.OPEN], variant: 'open' },
        { label: 'In Progress', value: stats[IssueStatus.IN_PROGRESS], variant: 'in-progress' },
        { label: 'Resolved', value: stats[IssueStatus.RESOLVED], variant: 'resolved' },
        { label: 'Closed', value: stats[IssueStatus.CLOSED], variant: 'closed' },
    ];

    return (
        <div className="stats-grid">
            {cards.map((card) => (
                <div key={card.variant} className={`stat-card ${card.variant}`}>
                    <div className="stat-label">{card.label}</div>
                    <div className="stat-value">{card.value}</div>
                </div>
            ))}
        </div>
    );
}
