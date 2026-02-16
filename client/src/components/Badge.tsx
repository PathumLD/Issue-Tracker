interface BadgeProps {
    type: 'status' | 'priority';
    value: string;
}

const statusStyles: Record<string, string> = {
    'open': 'bg-sky-50 text-sky-600 border-sky-200',
    'in progress': 'bg-amber-50 text-amber-600 border-amber-200',
    'resolved': 'bg-emerald-50 text-emerald-600 border-emerald-200',
    'closed': 'bg-slate-100 text-slate-600 border-slate-200',
};

const priorityStyles: Record<string, string> = {
    'high': 'bg-rose-50 text-rose-600 border-rose-200',
    'medium': 'bg-amber-50 text-amber-600 border-amber-200',
    'low': 'bg-emerald-50 text-emerald-600 border-emerald-200',
};

export default function Badge({ type, value }: BadgeProps) {
    const key = value.toLowerCase();
    const styles = type === 'status' ? statusStyles[key] : priorityStyles[key];

    return (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles || 'bg-slate-100 text-slate-600 border-slate-200'}`}>
            {value}
        </span>
    );
}
