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

### App with expenses
![App with expenses](./src/assets/expenses.png)

### Filtered shots
![Filtered shots](./src/assets/filtered.png)

### App at phone width
![App at phone width](./src/assets/phone.png)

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