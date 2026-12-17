import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { Wallet, TrendingUp, Calendar, Settings, List, Moon, Sun } from 'lucide-react';
import { startOfMonth, endOfMonth, format } from 'date-fns';

import StatsCard from '../components/dashboard/StatsCard';
import BudgetProgress from '../components/dashboard/BudgetProgress';
import RecentExpenses from '../components/dashboard/RecentExpenses';
import MonthlyChart from '../components/dashboard/MonthlyChart';
import CategorySummary from '../components/dashboard/CategorySummary';
import AddExpenseDialog from '../components/expenses/AddExpenseDialog';

export default function Dashboard() {
  const queryClient = useQueryClient();
  const [darkMode, setDarkMode] = useState(false);

  const { data: expenses = [] } = useQuery({
    queryKey: ['expenses'],
    queryFn: () => base44.entities.Expense.list('-date'),
  });

  const { data: settings } = useQuery({
    queryKey: ['settings'],
    queryFn: async () => {
      const allSettings = await base44.entities.Settings.list();
      return allSettings[0] || { monthly_budget: 0, dark_mode: false };
    },
  });

  useEffect(() => {
    if (settings) {
      setDarkMode(settings.dark_mode || false);
      document.documentElement.classList.toggle('dark', settings.dark_mode);
    }
  }, [settings]);

  const createExpenseMutation = useMutation({
    mutationFn: (data) => base44.entities.Expense.create({ ...data, amount: parseFloat(data.amount) }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['expenses'] }),
  });

  const toggleDarkMode = async () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    document.documentElement.classList.toggle('dark', newMode);
    
    if (settings?.id) {
      await base44.entities.Settings.update(settings.id, { dark_mode: newMode });
      queryClient.invalidateQueries({ queryKey: ['settings'] });
    }
  };

  const currentMonth = new Date();
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);

  const monthlyExpenses = expenses.filter((expense) => {
    const expenseDate = new Date(expense.date);
    return expenseDate >= monthStart && expenseDate <= monthEnd;
  });

  const totalSpent = monthlyExpenses.reduce((sum, expense) => sum + parseFloat(expense.amount || 0), 0);
  const budget = settings?.monthly_budget || 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Daily Expense Tracker</h1>
            <p className="text-gray-600 dark:text-gray-400">{format(new Date(), 'MMMM yyyy')}</p>
          </div>
          
          <div className="flex gap-3">
            <Button variant="outline" onClick={toggleDarkMode} size="icon">
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
            <Link to={createPageUrl('/settings')}>
              <Button variant="outline">
                <Settings className="mr-2 h-5 w-5" />
                Settings
              </Button>
            </Link>
            <AddExpenseDialog
              onSubmit={(data) => createExpenseMutation.mutate(data)}
              isLoading={createExpenseMutation.isPending}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatsCard
            title="Total Spent"
            value={`₹${totalSpent.toFixed(2)}`}
            icon={Wallet}
            color="blue"
          />
          <StatsCard
            title="Budget Remaining"
            value={`₹${Math.max(budget - totalSpent, 0).toFixed(2)}`}
            icon={TrendingUp}
            color="emerald"
          />
          <StatsCard
            title="Transactions"
            value={monthlyExpenses.length}
            icon={Calendar}
            color="amber"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <BudgetProgress budget={budget} spent={totalSpent} />
          <CategorySummary expenses={monthlyExpenses} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <MonthlyChart expenses={expenses} />
          <RecentExpenses expenses={monthlyExpenses.slice(0, 5)} />
        </div>

        <div className="mt-8 text-center">
          <Link to={createPageUrl('/expenses')}>
            <Button variant="outline" size="lg">
              <List className="mr-2 h-5 w-5" />
              View All Expenses
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
