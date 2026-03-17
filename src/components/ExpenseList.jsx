import { FiTrash2 } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { formatINR } from '../utils/formatCurrency';

const ExpenseList = ({ expenses, onDelete }) => {
    return (
        <div className="overflow-x-auto">
            <table className="w-full text-left">
                <thead>
                    <tr className="border-b border-gray-100 dark:border-gray-800">
                        <th className="pb-4 pt-0 font-semibold text-gray-500 dark:text-gray-400 text-sm">Category</th>
                        <th className="pb-4 pt-0 font-semibold text-gray-500 dark:text-gray-400 text-sm">Note</th>
                        <th className="pb-4 pt-0 font-semibold text-gray-500 dark:text-gray-400 text-sm">Date</th>
                        <th className="pb-4 pt-0 font-semibold text-gray-500 dark:text-gray-400 text-sm text-right">Amount</th>
                        <th className="pb-4 pt-0 w-12"></th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 dark:divide-gray-800/50">
                    <AnimatePresence mode='popLayout'>
                        {expenses.map((expense) => (
                            <motion.tr
                                key={expense.id}
                                layout
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                className="group"
                            >
                                <td className="py-4">
                                    <span className="px-3 py-1 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-full text-xs font-medium">
                                        {expense.category}
                                    </span>
                                </td>
                                <td className="py-4 text-gray-700 dark:text-gray-300 text-sm font-medium">
                                    {expense.note || '-'}
                                </td>
                                <td className="py-4 text-gray-500 dark:text-gray-400 text-sm">
                                    {expense.date}
                                </td>
                                <td className="py-4 text-right font-bold text-gray-900 dark:text-white">
                                    {formatINR(expense.amount)}
                                </td>
                                <td className="py-4 text-right">
                                    <button
                                        onClick={() => onDelete(expense.id)}
                                        className="p-2 text-gray-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                                    >
                                        <FiTrash2 />
                                    </button>
                                </td>
                            </motion.tr>
                        ))}
                    </AnimatePresence>
                </tbody>
            </table>
            {expenses.length === 0 && (
                <div className="py-12 text-center text-gray-400 text-sm">
                    No expenses recorded yet.
                </div>
            )}
        </div>
    );
};

export default ExpenseList;
