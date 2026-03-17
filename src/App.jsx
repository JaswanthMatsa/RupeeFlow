import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import { CategoryPieChart, ExpenseTrendGraph } from './components/Charts';
import AddExpenseModal from './components/AddExpenseModal';
import ExpenseList from './components/ExpenseList';
import DashboardSkeleton from './components/Skeleton';
import Insights from './components/Insights';
import Reports from './components/Reports';
import Settings from './components/Settings';
import { useExpenses } from './hooks/useExpenses';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('rupeeflow_darkmode');
    return saved ? JSON.parse(saved) : true;
  });

  const [activeTab, setActiveTab] = useState('dashboard');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const {
    expenses,
    addExpense,
    deleteExpense,
    totals,
    categoryData,
    trendData,
    setMonthlyBudget
  } = useExpenses();

  useEffect(() => {
    // Simulate initial loading for premium feel
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('rupeeflow_darkmode', JSON.stringify(darkMode));
  }, [darkMode]);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: 'spring', damping: 20, stiffness: 100 }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black transition-colors duration-500 font-sans">
      <Navbar darkMode={darkMode} toggleDarkMode={() => setDarkMode(!darkMode)} />

      <div className="flex">
        <Sidebar totals={totals} activeTab={activeTab} setActiveTab={setActiveTab} />

        <main className="flex-1 p-6 md:ml-64 transition-all duration-300 overflow-hidden">
          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.98, filter: 'blur(10px)' }}
                transition={{ duration: 0.5 }}
              >
                <DashboardSkeleton />
              </motion.div>
            ) : (
              <motion.div
                key={activeTab}
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="max-w-6xl mx-auto"
              >
                {activeTab === 'dashboard' && (
                  <>
                    <motion.header variants={itemVariants} className="mb-8 md:flex md:items-center md:justify-between space-y-4 md:space-y-0">
                      <div>
                        <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                          Dashboard <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">Overview</span>
                        </h2>
                        <p className="text-gray-500 dark:text-gray-400 mt-2 text-lg font-medium">
                          Welcome back! Here's your financial status.
                        </p>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.05, boxShadow: '0 20px 25px -5px rgba(79, 70, 229, 0.4)' }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setIsModalOpen(true)}
                        className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-3xl font-bold shadow-xl shadow-indigo-600/20 transition-all duration-300 flex items-center gap-3 group"
                      >
                        <span className="text-2xl group-hover:rotate-180 transition-transform duration-500">+</span>
                        Add Expense
                      </motion.button>
                    </motion.header>

                    <motion.div variants={itemVariants} className="mb-8">
                      <Dashboard totals={totals} />
                    </motion.div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                      <motion.div variants={itemVariants} className="glass p-8 rounded-[2rem] shadow-sm hover:shadow-2xl transition-all duration-500 h-96 group">
                        <CategoryPieChart data={categoryData} />
                      </motion.div>
                      <motion.div variants={itemVariants} className="glass p-8 rounded-[2rem] shadow-sm hover:shadow-2xl transition-all duration-500 h-96 group">
                        <ExpenseTrendGraph data={trendData} />
                      </motion.div>
                    </div>

                    <motion.section variants={itemVariants} className="glass rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500">
                      <div className="p-8 border-b border-gray-100 dark:border-gray-800/50 flex justify-between items-center">
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Recent Transactions</h3>
                      </div>
                      <div className="p-8">
                        <ExpenseList expenses={expenses} onDelete={deleteExpense} />
                      </div>
                    </motion.section>
                  </>
                )}

                {activeTab === 'insights' && (
                  <motion.div variants={itemVariants}>
                    <Insights />
                  </motion.div>
                )}

                {activeTab === 'reports' && (
                  <motion.div variants={itemVariants}>
                    <Reports />
                  </motion.div>
                )}

                {activeTab === 'settings' && (
                  <motion.div variants={itemVariants}>
                    <Settings
                      monthlyBudget={totals.monthlyBudget}
                      onUpdateBudget={setMonthlyBudget}
                    />
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      <AddExpenseModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={addExpense}
      />
    </div>
  );
}

export default App;
