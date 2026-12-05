<!-- # React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project. -->

# Pocket Expense Tracker

A simple expense tracking application built with React and Vite. It allows users to record expenses, organise them by category, monitor spending, and keep their records saved in the browser.

## Features

- Add new expenses with a title, amount, and category.
- Validate expense details before submission.
- Display a list of recorded expenses.
- Delete expenses.
- Filter expenses by category.
- Calculate the total amount spent.
- Display the number of recorded expenses.
- Save expenses using localStorage so they remain available after refreshing the page.
- Handle errors when loading saved expenses using try...catch.

## Technologies Used

- React
- JavaScript
- HTML
- CSS
- Vite
- Browser localStorage

## Getting Started

Follow these instructions to run the project locally.

### Prerequisites

- Node.js
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Toluwani03/pocket-expense-tracker.git
   ```

2. Navigate into the project folder:

   ```bash
   cd expense-tracker
   ```

3. Install the dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal to view the application.

## Screenshots

Screenshots of the application will be added here.

- Expense Tracker Dashboard
- Add Expense Form
- Expense List and Summary

## Project Structure

```text
src/
├── components/
│   ├── ExpenseForm.jsx
│   ├── ExpenseItem.jsx
│   ├── ExpenseList.jsx
│   └── Summary.jsx
├── App.jsx
├── App.css
└── main.jsx
```