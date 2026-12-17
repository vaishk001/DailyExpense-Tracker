import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { format, startOfMonth, endOfMonth } from 'date-fns';

import ExpenseFilters from '../components/expenses/ExpenseFilters';
import ExpensesList from '../components/expenses/ExpensesList';
import AddExpenseDialog from '../components/expenses/AddExpenseDialog';

export default function AllExpenses() {
  const queryClient = useQueryClient();
  const [editingExpense, setEditingExpense] = useState(null);
  const [filters, setFilters] = useState({
    category: 'all',
    startDate: format(startOfMonth(new Date()), 'yyyy-MM-dd'),
    endDate: format(endOfMonth(new Date()), 'yyyy-MM-dd'),
  });

  const { data: expenses = [] } = useQuery({
    queryKey: ['expenses'],
    queryFn: () => base44.entities.Expense.list('-date'),
  });

  const createExpenseMutation = useMutation({
    mutationFn: (data) => base44.entities.Expense.create({ ...data, amount: parseFloat(data.amount) }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['expenses'] });
      setEditingExpense(null);
    },
  });

  const updateExpenseMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.Expense.update(id, { ...data, amount: parseFloat(data.amount) }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['expenses'] });
      setEditingExpense(null);
    },
  });

  const deleteExpenseMutation = useMutation({
    mutationFn: (id) => base44.entities.Expense.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['expenses'] }),
  });

  const filteredExpenses = expenses.filter((expense) => {
    const expenseDate = new Date(expense.date);
    const start = new Date(filters.startDate);
    const end = new Date(filters.endDate);
    
    const dateMatch = expenseDate >= start && expenseDate <= end;
    const categoryMatch = filters.category === 'all' || expense.category === filters.category;
    
    return dateMatch && categoryMatch;
  });

  const totalAmount = filteredExpenses.reduce((sum, expense) => sum + parseFloat(expense.amount || 0), 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-4">
            <Link to={createPageUrl('/')}>
              <Button variant="outline" size="icon">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">All Expenses</h1>
              <p className="text-gray-600 dark:text-gray-400">
                {filteredExpenses.length} transactions • Total: ₹{totalAmount.toFixed(2)}
              </p>
            </div>
          </div>
          
          <AddExpenseDialog
            editExpense={editingExpense}
            onSubmit={(data) => {
              if (editingExpense) {
                updateExpenseMutation.mutate({ id: editingExpense._id || editingExpense.id, data });
              } else {
                createExpenseMutation.mutate(data);
              }
            }}
            isLoading={createExpenseMutation.isPending || updateExpenseMutation.isPending}
          />
        </div>

        <ExpenseFilters filters={filters} onFiltersChange={setFilters} />
        
        <ExpensesList
          expenses={filteredExpenses}
          onEdit={setEditingExpense}
          onDelete={(id) => deleteExpenseMutation.mutate(id)}
          isDeleting={deleteExpenseMutation.isPending}
        />
      </div>
    </div>
  );
}
