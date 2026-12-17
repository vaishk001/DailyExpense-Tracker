import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select } from '@/components/ui/select';
import { Plus, X } from 'lucide-react';
import { format } from 'date-fns';

export default function AddExpenseDialog({ onSubmit, editExpense = null, trigger = null }) {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    amount: '',
    category: 'Food',
    date: format(new Date(), 'yyyy-MM-dd'),
    note: ''
  });

  React.useEffect(() => {
    if (editExpense) {
      setFormData({
        amount: editExpense.amount || '',
        category: editExpense.category || 'Food',
        date: editExpense.date ? format(new Date(editExpense.date), 'yyyy-MM-dd') : format(new Date(), 'yyyy-MM-dd'),
        note: editExpense.note || ''
      });
      setOpen(true);
    }
  }, [editExpense]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onSubmit(formData);
    setFormData({
      amount: '',
      category: 'Food',
      date: format(new Date(), 'yyyy-MM-dd'),
      note: ''
    });
    setOpen(false);
  };

  return (
    <>
      {trigger ? (
        <div onClick={() => setOpen(true)}>{trigger}</div>
      ) : (
        <Button 
          onClick={() => setOpen(true)}
          className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 shadow-lg shadow-emerald-500/30"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Expense
        </Button>
      )}
      
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/80" onClick={() => setOpen(false)} />
          <div className="relative bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6 w-full max-w-md border dark:border-gray-800 z-50">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">{editExpense ? 'Edit Expense' : 'Add New Expense'}</h2>
              <button onClick={() => setOpen(false)} className="rounded-sm opacity-70 hover:opacity-100">
                <X className="h-4 w-4" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="amount">Amount (₹)</Label>
                <Input
                  id="amount"
                  type="number"
                  step="0.01"
                  required
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  placeholder="0.00"
                  className="text-lg"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select 
                  id="category"
                  value={formData.category} 
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                >
                  <option value="Food">🍕 Food</option>
                  <option value="Travel">✈️ Travel</option>
                  <option value="Shopping">🛍️ Shopping</option>
                  <option value="Bills">💰 Bills</option>
                  <option value="Others">📦 Others</option>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Input
                  id="date"
                  type="date"
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="note">Note (optional)</Label>
                <Textarea
                  id="note"
                  value={formData.note}
                  onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                  placeholder="What did you spend on?"
                  rows={3}
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button type="button" variant="outline" onClick={() => setOpen(false)} className="flex-1">
                  Cancel
                </Button>
                <Button type="submit" className="flex-1 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700">
                  {editExpense ? 'Update' : 'Add'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}