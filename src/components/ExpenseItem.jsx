function ExpenseItem({expense, onDelete}) {
    return (
        <div className="expense-item">
            <h3>{expense.title}</h3>
            <p>Amount: ₦{expense.amount.toFixed(2)}</p>
            <p>Category: {expense.category}</p>
            <button onClick={() => onDelete(expense.id)}>Delete</button>
        </div>
    );
}

export default ExpenseItem;