import { useState, useEffect, useMemo } from 'react';

const STORAGE_KEY = 'rupeeflow_expenses';
const BUDGET_KEY = 'rupeeflow_budget';

export const useExpenses = () => {
    const [expenses, setExpenses] = useState(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : [];
    });

    const [monthlyBudget, setMonthlyBudget] = useState(() => {
        const saved = localStorage.getItem(BUDGET_KEY);
        return saved ? JSON.parse(saved) : 50000; // Default budget ₹50,000
    });

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
    }, [expenses]);

    useEffect(() => {
        localStorage.setItem(BUDGET_KEY, JSON.stringify(monthlyBudget));
    }, [monthlyBudget]);

    const addExpense = (expense) => {
        const newExpense = {
            ...expense,
            id: Date.now().toString(),
            date: expense.date || new Date().toISOString().split('T')[0],
        };
        setExpenses((prev) => [newExpense, ...prev]);
    };

    const deleteExpense = (id) => {
        setExpenses((prev) => prev.filter((exp) => exp.id !== id));
    };

    const totals = useMemo(() => {
        const totalExpense = expenses.reduce((sum, exp) => sum + Number(exp.amount), 0);
        const remainingBudget = monthlyBudget - totalExpense;
        const expensePercentage = (totalExpense / monthlyBudget) * 100;

        return {
            totalExpense,
            monthlyBudget,
            remainingBudget,
            expensePercentage,
        };
    }, [expenses, monthlyBudget]);

    const categoryData = useMemo(() => {
        const categories = Array.from(new Set(expenses.map((exp) => exp.category)));
        return categories.map((cat) => ({
            name: cat,
            value: expenses
                .filter((exp) => exp.category === cat)
                .reduce((sum, exp) => sum + Number(exp.amount), 0),
        }));
    }, [expenses]);

    const trendData = useMemo(() => {
        // Basic trend: aggregate by date
        const sortedExpenses = [...expenses].sort((a, b) => new Date(a.date) - new Date(b.date));
        const dates = Array.from(new Set(sortedExpenses.map((exp) => exp.date)));

        return dates.map(date => ({
            date,
            amount: sortedExpenses
                .filter(exp => exp.date === date)
                .reduce((sum, exp) => sum + Number(exp.amount), 0)
        }));
    }, [expenses]);

    return {
        expenses,
        addExpense,
        deleteExpense,
        totals,
        categoryData,
        trendData,
        monthlyBudget,
        setMonthlyBudget,
    };
};
