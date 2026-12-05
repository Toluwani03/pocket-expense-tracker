import './App.css'
import ExpenseForm from './components/ExpenseForm'
import ExpenseList from './components/ExpenseList'
import ExpenseItem from './components/ExpenseItem'
import Summary from './components/Summary'

function App() {

  return (
    <>
      <p>Pocket Expense Tracker</p>

      <ExpenseForm />
      <ExpenseList />
      <ExpenseItem />
      <Summary />
    </>
  )
}

export default App
