function ExpenseItem({expense}) {
    return (
        <div>
            <h3>{expense.title}</h3>
            <p>Amount: ₦{expense.amount.toFixed(2)}</p>
            <p>Category: {expense.category}</p>
        </div>
    );
}

export default ExpenseItem;