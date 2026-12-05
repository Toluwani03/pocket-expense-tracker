import {useState} from 'react'
import './App.css'
import ExpenseForm from './components/ExpenseForm'
import ExpenseList from './components/ExpenseList'
import Summary from './components/Summary'

function App() {

  const [expenses, setExpenses] = useState([
    {
      id: 1,
      title: 'Car Insurance',
      amount: 294.67,
      category: 'Insurance',
    },

    {
      id: 2,
      title: 'New Desk (Wooden)',
      amount: 450,
      category: 'Furniture',
    }
  ])

  function addExpense(newExpense) {
    setExpenses([...expenses, newExpense])
  }


  return (
    <div>
      <p>Pocket Expense Tracker</p>

      <ExpenseForm />
      <ExpenseList expenses={expenses}/>
      <Summary />
    </div>
  )
}

export default App
