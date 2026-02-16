import type { IssueStats } from '../types';
import { IssueStatus } from '../types';

interface StatsCardProps {
    stats: IssueStats;
}

const cardConfig = [
    {
        label: 'Open',
        status: IssueStatus.OPEN,
        borderColor: 'border-l-sky-500',
        iconBg: 'bg-sky-100',
        iconColor: 'text-sky-600',
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        ),
    },
    {
        label: 'In Progress',
        status: IssueStatus.IN_PROGRESS,
        borderColor: 'border-l-amber-500',
        iconBg: 'bg-amber-100',
        iconColor: 'text-amber-600',
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
        ),
    },
    {
        label: 'Resolved',
        status: IssueStatus.RESOLVED,
        borderColor: 'border-l-emerald-500',
        iconBg: 'bg-emerald-100',
        iconColor: 'text-emerald-600',
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        ),
    },
    {
        label: 'Closed',
        status: IssueStatus.CLOSED,
        borderColor: 'border-l-slate-500',
        iconBg: 'bg-slate-100',
        iconColor: 'text-slate-600',
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
        ),
    },
];

export default function StatsCard({ stats }: StatsCardProps) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {cardConfig.map((card) => (
                <div
                    key={card.label}
                    className={`bg-white border border-border border-l-4 ${card.borderColor} rounded-xl p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md`}
                >
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-semibold text-text-secondary uppercase tracking-widest">
                            {card.label}
                        </span>
                        <div className={`w-9 h-9 rounded-lg ${card.iconBg} ${card.iconColor} flex items-center justify-center`}>
                            {card.icon}
                        </div>
                    </div>
                    <div className="text-3xl font-bold text-text-primary">
                        {stats[card.status]}
                    </div>
                </div>
            ))}
        </div>
    );
}
