import { motion } from 'framer-motion';
import { FiTrendingUp, FiTrendingDown, FiPieChart } from 'react-icons/fi';
import { formatINR } from '../utils/formatCurrency';

const SummaryCard = ({ title, amount, icon: Icon, color }) => (
    <motion.div
        variants={{
            hidden: { opacity: 0, y: 30, scale: 0.9 },
            show: { opacity: 1, y: 0, scale: 1 }
        }}
        className="glass p-8 rounded-[2rem] shadow-sm hover:shadow-2xl dark:shadow-none hover:-translate-y-2 transition-all duration-500 glow-indigo group overflow-hidden relative border-none"
    >
        <div className={`absolute top-0 right-0 w-32 h-32 ${color} opacity-10 blur-[80px] -mr-12 -mt-12 rounded-full group-hover:opacity-20 transition-opacity duration-500`}></div>
        <div className="flex items-center justify-between mb-8 relative z-10">
            <div className={`p-4 rounded-[1.25rem] ${color} shadow-2xl shadow-current/30 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 text-white`}>
                <Icon className="text-2xl" />
            </div>
        </div>
        <div className="relative z-10">
            <h3 className="text-gray-500 dark:text-gray-400 text-sm font-bold uppercase tracking-widest">{title}</h3>
            <p className="text-4xl font-black text-gray-900 dark:text-white mt-3 tracking-tight">
                {formatINR(amount)}
            </p>
        </div>
    </motion.div>
);

const Dashboard = ({ totals }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <SummaryCard
                title="Total Expenses"
                amount={totals.totalExpense}
                icon={FiTrendingDown}
                color="bg-gradient-to-br from-rose-500 to-red-600"
            />
            <SummaryCard
                title="Monthly Budget"
                amount={totals.monthlyBudget}
                icon={FiPieChart}
                color="bg-gradient-to-br from-indigo-500 to-blue-600"
            />
            <SummaryCard
                title="Remaining Budget"
                amount={totals.remainingBudget}
                icon={FiTrendingUp}
                color="bg-gradient-to-br from-emerald-500 to-green-600"
            />
        </div>
    );
};

export default Dashboard;
