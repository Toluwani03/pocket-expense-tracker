import ExpenseItem from './ExpenseItem'

function ExpenseList({expenses, onDelete}) {
    return (
        <div className="expense-list">
            <p className="section-title">Expense List</p>
            {expenses.map((expense) => (
                <ExpenseItem key={expense.id} expense={expense} onDelete={onDelete} />
            ))}
        </div>
    );
}

export default ExpenseList;