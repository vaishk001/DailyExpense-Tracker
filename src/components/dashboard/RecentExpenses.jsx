import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { ShoppingBag, Plane, Utensils, Receipt, Package } from 'lucide-react';

const categoryIcons = {
  Food: Utensils,
  Travel: Plane,
  Shopping: ShoppingBag,
  Bills: Receipt,
  Others: Package
};

const categoryColors = {
  Food: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
  Travel: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  Shopping: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
  Bills: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  Others: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400"
};

export default function RecentExpenses({ expenses }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
    >
      <Card className="backdrop-blur-sm bg-white/80 dark:bg-slate-900/80 border-slate-200 dark:border-slate-800">
        <CardHeader>
          <CardTitle className="text-slate-900 dark:text-white">Recent Expenses</CardTitle>
        </CardHeader>
        <CardContent>
          {expenses.length === 0 ? (
            <p className="text-center text-slate-500 dark:text-slate-400 py-8">No expenses yet</p>
          ) : (
            <div className="space-y-3">
              {expenses.slice(0, 5).map((expense, index) => {
                const Icon = categoryIcons[expense.category] || Package;
                return (
                  <motion.div
                    key={expense._id || expense.id || index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className={`p-2 rounded-lg ${categoryColors[expense.category]}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-slate-900 dark:text-white truncate">
                          {expense.note || expense.category}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {format(new Date(expense.date), 'MMM dd, yyyy')}
                        </p>
                      </div>
                    </div>
                    <span className="font-bold text-slate-900 dark:text-white text-lg">
                      ₹{expense.amount.toFixed(2)}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}