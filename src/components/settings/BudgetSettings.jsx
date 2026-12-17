import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Wallet } from 'lucide-react';

export default function BudgetSettings({ settings, onUpdate, isUpdating }) {
  const [budget, setBudget] = useState(settings?.monthly_budget || 0);

  const handleSave = () => {
    onUpdate({ ...settings, monthly_budget: parseFloat(budget) || 0 });
  };

  return (
    <Card className="backdrop-blur-sm bg-white/80 dark:bg-slate-900/80 border-slate-200 dark:border-slate-800">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-slate-900 dark:text-white">
          <Wallet className="w-5 h-5" />
          Monthly Budget
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="budget">Set your monthly spending limit</Label>
          <div className="flex gap-3">
            <Input
              id="budget"
              type="number"
              step="0.01"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              placeholder="1000.00"
              className="flex-1"
            />
            <Button 
              onClick={handleSave}
              disabled={isUpdating}
              className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700"
            >
              {isUpdating ? 'Saving...' : 'Save'}
            </Button>
          </div>
        </div>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          You'll receive warnings when approaching your budget limit
        </p>
      </CardContent>
    </Card>
  );
}