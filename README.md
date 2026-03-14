# Professional Expense Calculator & Planner

A privacy-first, premium local web application for tracking general expenses, managing monthly budgets, and creating specific Shopping Project lists (like a PC Build or Room Renovation).

## Features

- **Monthly Dashboard**: Track your overall general expenses categorized by Type (Food, Transport, Travel, etc.). Features a dynamic Pie Chart to visually understand spending habits.
- **Tax Tracking**: Easily apply customizable tax rates (like GST) to your business expenses.
- **Shopping Project Planner**: Create specialized shopping lists for specific projects. Set a budget, track items, and include direct web URLs to purchase them later.
- **Private & Local**: Stores all data directly inside your browser using `localStorage`. No databases, no telemetry, maximum privacy.
- **Native Excel Export**: One-click robust export dumps all your exact expenses, shopping projects, and item URLs into a clean, formatted `.xlsx` file.

## Tech Stack
- React
- Vite
- Vanilla CSS (Custom Glassmorphism Design)
- Recharts (Analytics Data)
- SheetJS (`xlsx`) (Export handling)

## How to Run Locally

You must have [Node.js](https://nodejs.org/) installed.

1. Clone or download this repository.
2. Open your terminal to this project folder.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Run the development server:
   ```bash
   npm run dev
   ```
5. Click the `http://localhost:5173` link printed in your terminal. 

## License
Provided under the [CC0 1.0 Universal](LICENSE) License structure. Public domain dedication.
