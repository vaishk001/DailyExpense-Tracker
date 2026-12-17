import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';

export default function StatsCard({ title, value, icon: Icon, trend, color = "emerald" }) {
  const colorClasses = {
    emerald: "from-emerald-500 to-teal-600",
    red: "from-red-500 to-rose-600",
    blue: "from-blue-500 to-indigo-600",
    amber: "from-amber-500 to-orange-600"
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card className="relative overflow-hidden backdrop-blur-sm bg-white/80 dark:bg-slate-900/80 border-slate-200 dark:border-slate-800 hover:shadow-xl transition-all duration-300">
        <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${colorClasses[color]} opacity-5 rounded-full blur-3xl`} />
        
        <div className="p-6 relative z-10">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">{title}</p>
              <h3 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
                {value}
              </h3>
              {trend && (
                <p className="text-xs text-slate-500 dark:text-slate-500 mt-2">{trend}</p>
              )}
            </div>
            <div className={`p-3 rounded-xl bg-gradient-to-br ${colorClasses[color]} shadow-lg`}>
              <Icon className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}