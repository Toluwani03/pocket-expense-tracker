import {useEffect, useState} from 'react'
import './App.css'
import ExpenseForm from './components/ExpenseForm'
import ExpenseList from './components/ExpenseList'
import Summary from './components/Summary'

function loadExpenses() {
  try {
    const savedExpenses = JSON.parse(localStorage.getItem('expenses'));
    return savedExpenses || [
      {
        id: 1,
        title: 'Car Insurance',
        amount: 294.67,
        category: 'Bills',
      },

      {
        id: 2,
        title: 'New Desk (Wooden)',
        amount: 450,
        category: 'Others',
      }
    ];
  } catch (error) {
    console.error('Error loading expenses from localStorage:', error);
    return [
      {
        id: 1,
        title: 'Car Insurance',
        amount: 294.67,
        category: 'Bills',
      },

      {
        id: 2,
        title: 'New Desk (Wooden)',
        amount: 450,
        category: 'Others',
      }
    ];
  }
}

function App() {

  const [expenses, setExpenses] = useState(() => {
    return loadExpenses();
      
  });

  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]);

  const [filter, setFilter] = useState('All');

  const filteredExpenses = filter === 'All' ? expenses : expenses.filter(expense => expense.category === filter);

  function addExpense(newExpense) {
    setExpenses([...expenses, newExpense])
  }

  function deleteExpense(id) {
    setExpenses(expenses.filter((expense) => expense.id !== id))
  }

  return (
    <div className='app-container'>
      <p className='app-title'>Pocket Expense Tracker</p>

      <select className='category-filter' value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="All">All</option>
        <option value="Food">Food</option>
        <option value="Transport">Transport</option>
        <option value="Bills">Bills</option>
        <option value="Others">Others</option>
      </select>

      <ExpenseForm onAdd={addExpense} />
      <ExpenseList expenses={filteredExpenses} onDelete={deleteExpense} />
      <Summary expenses={filteredExpenses} />
    </div>
  )
}

export default App
