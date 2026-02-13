interface ConfirmDialogProps {
    title: string;
    message: string;
    confirmLabel: string;
    variant?: 'danger' | 'warning' | 'success' | 'primary';
    onConfirm: () => void;
    onCancel: () => void;
}

export default function ConfirmDialog({
    title,
    message,
    confirmLabel,
    variant = 'danger',
    onConfirm,
    onCancel,
}: ConfirmDialogProps) {
    const btnClass = variant === 'danger'
        ? 'btn btn-danger'
        : variant === 'success'
            ? 'btn btn-success'
            : variant === 'warning'
                ? 'btn btn-secondary' // Warning content usually uses secondary or distinct style, but keeping it simple
                : 'btn btn-primary';

    return (
        <div className="modal-overlay" onClick={onCancel}>
            <div className="modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '400px' }}>
                <h2>{title}</h2>
                <p style={{ marginBottom: '24px', color: 'rgba(255,255,255,0.7)' }}>
                    {message}
                </p>
                <div className="modal-actions">
                    <button onClick={onCancel} className="btn btn-secondary">
                        Cancel
                    </button>
                    <button onClick={onConfirm} className={btnClass}>
                        {confirmLabel}
                    </button>
                </div>
            </div>
        </div>
    );
}
