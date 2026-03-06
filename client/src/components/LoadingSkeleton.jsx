export function LoadingSkeleton({ count = 3, className = '' }) {
    return (
        <div className={`space-y-4 ${className}`}>
            {Array.from({ length: count }).map((_, i) => (
                <div key={i} className="skeleton h-24 w-full rounded-2xl" />
            ))}
        </div>
    );
}

export function CardSkeleton({ count = 3 }) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: count }).map((_, i) => (
                <div key={i} className="skeleton h-48 w-full rounded-2xl" />
            ))}
        </div>
    );
}

// "StatSkeleton" aliased as "StatsSkeleton"
export function StatsSkeleton() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="skeleton h-32 w-full rounded-2xl" />
            ))}
        </div>
    );
}

// Simplified version for a single project card skeleton
export function ProjectSkeleton() {
    return (
        <div className="p-6 rounded-3xl bg-dark-900 border border-dark-800 animate-pulse">
            <div className="w-12 h-12 rounded-2xl bg-dark-800 mb-6" />
            <div className="h-6 w-3/4 bg-dark-800 rounded-lg mb-4" />
            <div className="h-4 w-full bg-dark-800 rounded-lg mb-2" />
            <div className="h-4 w-1/2 bg-dark-800 rounded-lg mb-6" />
            <div className="pt-6 border-t border-dark-800 flex justify-between">
                <div className="h-4 w-20 bg-dark-800 rounded-lg" />
                <div className="h-4 w-12 bg-dark-800 rounded-lg" />
            </div>
        </div>
    );
}

export { StatsSkeleton as StatSkeleton }; // Export both names for compatibility
