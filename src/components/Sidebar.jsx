import { FiHome, FiBarChart2, FiSettings, FiActivity } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Sidebar = ({ totals, activeTab, setActiveTab }) => {
    const menuItems = [
        { id: 'dashboard', icon: <FiHome />, label: 'Dashboard' },
        { id: 'insights', icon: <FiActivity />, label: 'Insights' },
        { id: 'reports', icon: <FiBarChart2 />, label: 'Reports' },
        { id: 'settings', icon: <FiSettings />, label: 'Settings' },
    ];

    const percentage = Math.min(totals?.expensePercentage || 0, 100);
    const colorClass = percentage > 85 ? 'bg-rose-500' : percentage > 60 ? 'bg-amber-500' : 'bg-emerald-500';

    return (
        <aside className="fixed left-0 top-16 h-[calc(100vh-64px)] w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 transition-colors duration-300 hidden md:flex flex-col py-6 px-4">
            <div className="space-y-2">
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${activeTab === item.id
                            ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400'
                            : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800/50 hover:text-gray-700 dark:hover:text-gray-200'
                            }`}
                    >
                        <span className="text-lg">{item.icon}</span>
                        {item.label}
                    </button>
                ))}
            </div>

            <div className="mt-auto p-4 bg-gradient-to-br from-indigo-600/5 to-violet-600/5 rounded-2xl border border-gray-100 dark:border-gray-800/50">
                <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
                    Monthly Budget
                </p>
                <div className="h-2 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${percentage}%` }}
                        className={`h-full rounded-full ${colorClass}`}
                    ></motion.div>
                </div>
                <p className="mt-3 text-[10px] text-gray-500 dark:text-gray-400 flex justify-between">
                    <span>{Math.round(percentage)}% used</span>
                    <span>₹{Math.round(totals?.totalExpense || 0).toLocaleString()} / ₹{Math.round(totals?.monthlyBudget || 0).toLocaleString()}</span>
                </p>
            </div>
        </aside>
    );
};

export default Sidebar;
