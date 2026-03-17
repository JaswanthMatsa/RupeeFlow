import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiUser, FiBell, FiShield, FiGlobe, FiTarget, FiEdit2, FiCheck } from 'react-icons/fi';

const Settings = ({ monthlyBudget, onUpdateBudget }) => {
    const [localBudget, setLocalBudget] = useState(monthlyBudget);
    const [isEditingBudget, setIsEditingBudget] = useState(false);

    const handleSaveBudget = () => {
        onUpdateBudget(Number(localBudget));
        setIsEditingBudget(false);
    };

    const settingsSections = [
        {
            title: "Financial Profile",
            icon: <FiTarget className="text-rose-500" />,
            items: [
                {
                    label: "Monthly Budget",
                    value: isEditingBudget ? (
                        <div className="flex items-center gap-2">
                            <span className="text-gray-400">₹</span>
                            <input
                                type="number"
                                value={localBudget}
                                onChange={(e) => setLocalBudget(e.target.value)}
                                className="w-24 bg-transparent border-b border-indigo-500 focus:outline-none text-gray-900 dark:text-white font-bold text-sm"
                                autoFocus
                            />
                            <button
                                onClick={handleSaveBudget}
                                title="Save Budget"
                                className="p-1 hover:bg-emerald-500/10 text-emerald-500 rounded-lg transition-colors"
                            >
                                <FiCheck />
                            </button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-3">
                            <span>₹{monthlyBudget.toLocaleString()}</span>
                            <button
                                onClick={() => setIsEditingBudget(true)}
                                title="Edit Budget"
                                className="p-1.5 hover:bg-indigo-500/10 text-indigo-500 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                            >
                                <FiEdit2 size={14} />
                            </button>
                        </div>
                    ),
                    type: "custom"
                },
                { label: "Currency Display", value: "INR (₹)", type: "select" },
            ]
        },
        {
            title: "Preferences",
            icon: <FiGlobe className="text-indigo-500" />,
            items: [
                { label: "Default Category", value: "General", type: "select" },
                { label: "Language", value: "English", type: "select" },
            ]
        },
        {
            title: "Notifications",
            icon: <FiBell className="text-amber-500" />,
            items: [
                { label: "Budget Alerts", value: "On", type: "toggle" },
                { label: "Weekly Summaries", value: "Off", type: "toggle" },
            ]
        }
    ];

    return (
        <div className="space-y-8 pb-12">
            <header className="mb-8">
                <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                    App <span className="bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent">Settings</span>
                </h2>
                <p className="text-gray-500 dark:text-gray-400 mt-2 text-lg font-medium">
                    Customize your RupeeFlow experience.
                </p>
            </header>

            <div className="grid grid-cols-1 gap-8">
                {settingsSections.map((section, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="glass overflow-hidden rounded-[2.5rem] border border-gray-100 dark:border-gray-800/50"
                    >
                        <div className="p-8 border-b border-gray-100 dark:border-gray-800/50 bg-gray-50/50 dark:bg-gray-800/10 flex items-center gap-4">
                            <div className="p-3 bg-white dark:bg-gray-800 rounded-2xl shadow-sm">
                                {section.icon}
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">{section.title}</h3>
                        </div>
                        <div className="p-8 space-y-6">
                            {section.items.map((item, itemIdx) => (
                                <div key={itemIdx} className="flex justify-between items-center group">
                                    <span className="text-gray-600 dark:text-gray-400 font-medium">{item.label}</span>
                                    <div className="flex items-center gap-4">
                                        {item.type === 'toggle' ? (
                                            <div className={`w-12 h-6 rounded-full transition-colors duration-300 flex items-center px-1 ${item.value === 'On' ? 'bg-indigo-600' : 'bg-gray-300 dark:bg-gray-700'}`}>
                                                <div className={`w-4 h-4 bg-white rounded-full shadow-md transition-transform duration-300 translate-x-${item.value === 'On' ? '6' : '0'}`}></div>
                                            </div>
                                        ) : item.type === 'custom' ? (
                                            <div className="text-sm font-bold text-gray-900 dark:text-white">
                                                {item.value}
                                            </div>
                                        ) : (
                                            <span className="bg-gray-100 dark:bg-gray-800/50 px-4 py-2 rounded-xl text-sm font-bold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700/50 group-hover:border-indigo-500/50 transition-colors">
                                                {item.value}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="flex justify-end gap-4 mt-8">
                <button className="px-8 py-4 glass border border-gray-100 dark:border-gray-800/50 rounded-3xl font-bold text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all">
                    Reset Defaults
                </button>
                <button className="px-10 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-3xl font-bold shadow-xl shadow-indigo-600/30 transition-all">
                    Save Changes
                </button>
            </div>
        </div>
    );
};

export default Settings;
