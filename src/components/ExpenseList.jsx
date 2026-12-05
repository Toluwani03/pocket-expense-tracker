import ExpenseItem from './ExpenseItem'

function ExpenseList({expenses, onDelete}) {
    return (
        <div>
            <p>Expense List</p>
            {expenses.map((expense) => (
                <ExpenseItem key={expense.id} expense={expense} onDelete={onDelete} />
            ))}
        </div>
    );
}

export default ExpenseList;