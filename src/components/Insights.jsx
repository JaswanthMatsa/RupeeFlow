import { motion } from 'framer-motion';
import { FiTrendingUp, FiArrowUpRight, FiPieChart, FiAlertCircle } from 'react-icons/fi';

const Insights = () => {
    const insightsData = [
        {
            title: "Spending Efficiency",
            value: "72%",
            status: "Good",
            icon: <FiTrendingUp className="text-emerald-500" />,
            description: "Your spending is well within the healthy range for your income.",
            color: "emerald"
        },
        {
            title: "Top Category",
            value: "Food & Dining",
            status: "High",
            icon: <FiPieChart className="text-amber-500" />,
            description: "Food accounts for 45% of your total monthly expenses.",
            color: "amber"
        },
        {
            title: "Saving Potential",
            value: "₹5,400",
            status: "Available",
            icon: <FiArrowUpRight className="text-indigo-500" />,
            description: "Reducing dining out by 20% could save you this much monthly.",
            color: "indigo"
        }
    ];

    return (
        <div className="space-y-8">
            <header className="mb-8">
                <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                    Financial <span className="bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">Insights</span>
                </h2>
                <p className="text-gray-500 dark:text-gray-400 mt-2 text-lg font-medium">
                    AI-powered analysis of your spending habits.
                </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {insightsData.map((insight, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="glass p-6 rounded-[2rem] border border-gray-100 dark:border-gray-800/50 hover:shadow-xl transition-all duration-300"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div className={`p-3 bg-${insight.color}-500/10 rounded-2xl`}>
                                {insight.icon}
                            </div>
                            <span className={`text-xs font-bold px-3 py-1 bg-${insight.color}-500/10 text-${insight.color}-500 rounded-full uppercase tracking-wider`}>
                                {insight.status}
                            </span>
                        </div>
                        <h3 className="text-gray-500 dark:text-gray-400 text-sm font-semibold mb-1">{insight.title}</h3>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white mb-3">{insight.value}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                            {insight.description}
                        </p>
                    </motion.div>
                ))}
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass p-8 rounded-[2rem] border border-gray-100 dark:border-gray-800/50 bg-gradient-to-br from-indigo-500/5 to-purple-500/5"
            >
                <div className="flex gap-4 items-start">
                    <div className="p-3 bg-indigo-500/10 rounded-2xl text-indigo-500 mt-1">
                        <FiAlertCircle className="text-xl" />
                    </div>
                    <div>
                        <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Smart Recommendation</h4>
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed max-w-2xl">
                            We've noticed a 15% increase in your entertainment subscriptions this month.
                            Reviewing dormant services could free up approximately ₹1,200 for your savings goal.
                        </p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Insights;
