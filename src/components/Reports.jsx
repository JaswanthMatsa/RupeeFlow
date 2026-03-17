import { motion } from 'framer-motion';
import { FiDownload, FiFilter, FiCalendar } from 'react-icons/fi';

const Reports = () => {
    return (
        <div className="space-y-8">
            <header className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                        Detailed <span className="bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent">Reports</span>
                    </h2>
                    <p className="text-gray-500 dark:text-gray-400 mt-2 text-lg font-medium">
                        Analyze and export your financial records.
                    </p>
                </div>

                <div className="flex gap-3">
                    <button className="px-5 py-2.5 glass border border-gray-100 dark:border-gray-800/50 rounded-2xl text-sm font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-2 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all">
                        <FiFilter /> Filter
                    </button>
                    <button className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-600/20 rounded-2xl text-sm font-semibold flex items-center gap-2 transition-all">
                        <FiDownload /> Export CSV
                    </button>
                </div>
            </header>

            <div className="glass rounded-[2rem] border border-gray-100 dark:border-gray-800/50 overflow-hidden">
                <div className="p-8 border-b border-gray-100 dark:border-gray-800/50 bg-gray-50/50 dark:bg-gray-800/20 flex items-center gap-3">
                    <FiCalendar className="text-indigo-500" />
                    <span className="font-bold text-gray-900 dark:text-white">February 2026 Summary</span>
                </div>
                <div className="p-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { label: "Total Income", value: "₹0" },
                            { label: "Total Expenses", value: "₹0" },
                            { label: "Net Savings", value: "₹0" },
                            { label: "Savings Rate", value: "0%" }
                        ].map((stat, i) => (
                            <div key={i} className="space-y-1">
                                <p className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">{stat.label}</p>
                                <p className="text-2xl font-black text-gray-900 dark:text-white">{stat.value}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="glass p-12 rounded-[2rem] border border-gray-100 dark:border-gray-800/50 text-center space-y-4">
                <div className="w-20 h-20 bg-indigo-500/10 rounded-[2rem] flex items-center justify-center mx-auto text-indigo-500">
                    <FiBarChart2 className="text-3xl" />
                </div>
                <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">No sufficient data for detailed reporting</h3>
                    <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto mt-2">
                        Add more expenses over time to generate monthly comparisons, category year-over-year analysis and more.
                    </p>
                </div>
            </div>
        </div>
    );
};

const FiBarChart2 = ({ className }) => (
    <svg
        stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24"
        strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em"
        xmlns="http://www.w3.org/2000/svg" className={className}
    >
        <line x1="18" y1="20" x2="18" y2="10"></line>
        <line x1="12" y1="20" x2="12" y2="4"></line>
        <line x1="6" y1="20" x2="6" y2="14"></line>
    </svg>
);

export default Reports;
