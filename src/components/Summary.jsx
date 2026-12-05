function Summary({ expenses }) {
    const totalAmount = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    const expenseCount = expenses.length;

    return (
        <div>
            <p>Total Expenses: ₦{totalAmount.toFixed(2)}</p>
            <p>Number of Expenses: {expenseCount}</p>
        </div>
    );
}

export default Summary;