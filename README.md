# Daily Expense Tracker

A full-stack MERN application for tracking daily spending, managing monthly budgets, and visualizing expense patterns.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Open%20Application-16a34a?style=for-the-badge&logo=vercel&logoColor=white)](https://dailyexpense-tracker-red.vercel.app/)

**Live application:** [dailyexpense-tracker-red.vercel.app](https://dailyexpense-tracker-red.vercel.app/)

## Features

- Add, edit, delete, and categorize expenses.
- Filter transactions by date and category.
- Track monthly spending and budget progress.
- Explore monthly charts and category summaries.
- Customize the monthly budget and switch between light and dark themes.

## Tech stack

| Frontend | Backend | Database | Deployment |
| --- | --- | --- | --- |
| React, Vite, Tailwind CSS, Recharts, Framer Motion, TanStack Query | Node.js, Express, Mongoose | MongoDB Atlas | Vercel |

## Run locally

```bash
npm install
npm run dev
```

Create a local `.env` file before running the project and set `MONGODB_URI` to your MongoDB connection string. Never commit the actual credentials.

Frontend: `http://localhost:5173` · Backend: `http://localhost:3000`

## Deployment

The Vite frontend and Express API are deployed as separate Vercel projects. Frontend API requests are forwarded to the backend through the root `vercel.json` configuration.

> **Demo note:** This version uses shared expense records without user authentication. Use sample data only, not personal financial information.
