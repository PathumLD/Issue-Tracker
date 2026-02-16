interface PaginationControlsProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

export default function PaginationControls({
    currentPage,
    totalPages,
    onPageChange,
}: PaginationControlsProps) {
    if (totalPages <= 1) return null;

    return (
        <div className="flex items-center justify-center gap-3 mt-6 pt-4 border-t border-border">
            <button
                onClick={() => onPageChange(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 border border-border rounded-lg bg-white text-text-secondary text-sm font-medium transition-all duration-200 hover:bg-slate-50 hover:text-accent disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-text-secondary"
            >
                ← Previous
            </button>
            <span className="text-sm text-text-secondary px-2">
                Page <span className="font-semibold text-text-primary">{currentPage}</span> of <span className="font-semibold text-text-primary">{totalPages}</span>
            </span>
            <button
                onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="px-4 py-2 border border-border rounded-lg bg-white text-text-secondary text-sm font-medium transition-all duration-200 hover:bg-slate-50 hover:text-accent disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-text-secondary"
            >
                Next →
            </button>
        </div>
    );
}
