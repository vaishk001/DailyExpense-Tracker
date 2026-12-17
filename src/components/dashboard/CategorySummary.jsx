import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ShoppingBag, Plane, Utensils, Receipt, Package } from 'lucide-react';

const categoryIcons = {
  Food: Utensils,
  Travel: Plane,
  Shopping: ShoppingBag,
  Bills: Receipt,
  Others: Package
};

const categoryColors = {
  Food: { bg: "bg-orange-500", text: "text-orange-600 dark:text-orange-400" },
  Travel: { bg: "bg-blue-500", text: "text-blue-600 dark:text-blue-400" },
  Shopping: { bg: "bg-purple-500", text: "text-purple-600 dark:text-purple-400" },
  Bills: { bg: "bg-red-500", text: "text-red-600 dark:text-red-400" },
  Others: { bg: "bg-slate-500", text: "text-slate-600 dark:text-slate-400" }
};

export default function CategorySummary({ expenses }) {
  const categoryTotals = {};
  let totalAmount = 0;

  expenses.forEach(expense => {
    categoryTotals[expense.category] = (categoryTotals[expense.category] || 0) + expense.amount;
    totalAmount += expense.amount;
  });

  const categories = ['Food', 'Travel', 'Shopping', 'Bills', 'Others'];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.4 }}
    >
      <Card className="backdrop-blur-sm bg-white/80 dark:bg-slate-900/80 border-slate-200 dark:border-slate-800">
        <CardHeader>
          <CardTitle className="text-slate-900 dark:text-white">Category Breakdown</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {categories.map((category, index) => {
            const Icon = categoryIcons[category];
            const amount = categoryTotals[category] || 0;
            const percentage = totalAmount > 0 ? (amount / totalAmount) * 100 : 0;
            const colors = categoryColors[category];

            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="space-y-2"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Icon className={`w-4 h-4 ${colors.text}`} />
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{category}</span>
                  </div>
                  <span className="text-sm font-bold text-slate-900 dark:text-white">
                    ₹{amount.toFixed(2)}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Progress 
                    value={percentage} 
                    className="h-2 flex-1"
                    indicatorClassName={colors.bg}
                  />
                  <span className="text-xs text-slate-500 dark:text-slate-400 w-12 text-right">
                    {percentage.toFixed(0)}%
                  </span>
                </div>
              </motion.div>
            );
          })}
        </CardContent>
      </Card>
    </motion.div>
  );
}