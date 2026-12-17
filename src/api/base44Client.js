import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
});

export const base44 = {
  entities: {
    Expense: {
      list: async (sort) => {
        const { data } = await api.get('/expenses');
        if (sort === '-date') {
          return data.sort((a, b) => new Date(b.date) - new Date(a.date));
        }
        return data;
      },
      get: async (id) => {
        const { data } = await api.get(`/expenses/${id}`);
        return data;
      },
      create: async (expense) => {
        const { data } = await api.post('/expenses', expense);
        return data;
      },
      update: async (id, expense) => {
        const { data } = await api.put(`/expenses/${id}`, expense);
        return data;
      },
      delete: async (id) => {
        const { data } = await api.delete(`/expenses/${id}`);
        return data;
      },
    },
    Settings: {
      list: async () => {
        const { data } = await api.get('/settings');
        return data;
      },
      get: async (id) => {
        const { data } = await api.get(`/settings/${id}`);
        return data;
      },
      create: async (settings) => {
        const { data } = await api.post('/settings', settings);
        return data;
      },
      update: async (id, settings) => {
        const { data } = await api.put(`/settings/${id}`, settings);
        return data;
      },
    },
  },
};
