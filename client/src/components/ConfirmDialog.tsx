interface ConfirmDialogProps {
    title: string;
    message: string;
    confirmLabel: string;
    variant?: 'danger' | 'warning' | 'success' | 'primary';
    onConfirm: () => void;
    onCancel: () => void;
}

const variantStyles: Record<string, string> = {
    danger: 'bg-danger text-white hover:bg-red-600',
    success: 'bg-success text-white hover:bg-emerald-600',
    warning: 'bg-warning text-white hover:bg-amber-600',
    primary: 'bg-accent text-white hover:bg-accent-hover',
};

export default function ConfirmDialog({
    title,
    message,
    confirmLabel,
    variant = 'danger',
    onConfirm,
    onCancel,
}: ConfirmDialogProps) {
    return (
        <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in"
            onClick={onCancel}
        >
            <div
                className="bg-white border border-border rounded-2xl p-7 w-[90%] max-w-md shadow-2xl animate-slide-up"
                onClick={(e) => e.stopPropagation()}
            >
                <h2 className="text-lg font-bold text-text-primary mb-2">{title}</h2>
                <p className="text-sm text-text-secondary mb-7 leading-relaxed">{message}</p>

                <div className="flex gap-3 justify-end">
                    <button
                        onClick={onCancel}
                        className="px-5 py-2.5 bg-white border border-border text-text-secondary rounded-xl text-sm font-medium hover:bg-slate-50 hover:text-text-primary transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onConfirm}
                        className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 shadow-sm ${variantStyles[variant] || variantStyles.danger}`}
                    >
                        {confirmLabel}
                    </button>
                </div>
            </div>
        </div>
    );
}
