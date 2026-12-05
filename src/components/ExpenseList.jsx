import ExpenseItem from './ExpenseItem'

function ExpenseList({expenses}) {
    return (
        <div>
            <p>Expense List</p>
            {expenses.map((expense) => (
                <ExpenseItem key={expense.id} expense={expense} />
            ))}
        </div>
    );
}

export default ExpenseList;