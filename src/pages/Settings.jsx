import React from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

import BudgetSettings from '../components/settings/BudgetSettings';

export default function Settings() {
  const queryClient = useQueryClient();

  const { data: settings, isLoading } = useQuery({
    queryKey: ['settings'],
    queryFn: async () => {
      const allSettings = await base44.entities.Settings.list();
      return allSettings[0] || { monthly_budget: 0, dark_mode: false };
    },
  });

  const updateSettingsMutation = useMutation({
    mutationFn: async (data) => {
      if (settings?._id || settings?.id) {
        return base44.entities.Settings.update(settings._id || settings.id, data);
      } else {
        return base44.entities.Settings.create(data);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['settings'] });
    },
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 transition-colors">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Link to={createPageUrl('/')}>
            <Button variant="outline" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Settings</h1>
            <p className="text-gray-600 dark:text-gray-400">Manage your budget preferences</p>
          </div>
        </div>

        {!isLoading && (
          <BudgetSettings
            settings={settings}
            onUpdate={(data) => updateSettingsMutation.mutate(data)}
            isUpdating={updateSettingsMutation.isPending}
          />
        )}
      </div>
    </div>
  );
}
