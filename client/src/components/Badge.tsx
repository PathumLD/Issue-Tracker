interface BadgeProps {
    type: 'status' | 'priority';
    value: string;
}

export default function Badge({ type, value }: BadgeProps) {
    const className = `badge ${type}-${value.toLowerCase().replace(' ', '-')}`;
    return <span className={className}>{value}</span>;
}
