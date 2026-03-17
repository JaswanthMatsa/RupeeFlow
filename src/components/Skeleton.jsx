import { motion } from 'framer-motion';

const SkeletonCard = () => (
    <div className="glass p-6 rounded-3xl shadow-sm glow-indigo relative overflow-hidden h-40">
        <div className="shimmer absolute inset-0"></div>
        <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 skeleton"></div>
        </div>
        <div className="w-24 h-4 skeleton mb-2"></div>
        <div className="w-32 h-8 skeleton"></div>
    </div>
);

const SkeletonChart = () => (
    <div className="glass p-6 rounded-3xl shadow-sm h-80 relative overflow-hidden">
        <div className="shimmer absolute inset-0"></div>
        <div className="w-40 h-4 skeleton mb-6"></div>
        <div className="flex items-center justify-center h-48">
            <div className="w-40 h-40 rounded-full border-8 border-gray-100 dark:border-gray-800 animate-pulse"></div>
        </div>
    </div>
);

const DashboardSkeleton = () => {
    return (
        <div className="max-w-6xl mx-auto animate-in fade-in duration-700">
            <header className="mb-8 space-y-4">
                <div className="w-64 h-10 skeleton"></div>
                <div className="w-96 h-4 skeleton"></div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <SkeletonCard />
                <SkeletonCard />
                <SkeletonCard />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                <SkeletonChart />
                <SkeletonChart />
            </div>

            <div className="glass rounded-3xl p-6 h-64 skeleton opacity-50"></div>
        </div>
    );
};

export default DashboardSkeleton;
