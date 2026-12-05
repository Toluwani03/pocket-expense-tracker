import {useState} from 'react'

function ExpenseForm({ onAdd }) {
    const [title, setTitle] = useState('');
    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState('');
    const [error, setError] = useState('');

    function handleSubmit(e) {
        e.preventDefault();
        if (title.trim() === '' || amount <= 0 || category === '') {
            setError('Please enter a valid title, amount, and category.');
            return;
        }
        setError('');

        const newExpense = {
            id: Date.now(),
            title,
            amount: parseFloat(amount),
            category,
        };
        onAdd(newExpense);

        setTitle('');
        setAmount('');
        setCategory('');
    }

    return (
        <form onSubmit={handleSubmit}>
            <div className="new-expense__controls">
                <p>Expense Form</p>

                {error && <p style={{color: 'red'}}>{error}</p>}

                <input
                    type="text"
                    placeholder="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <input
                    type="number"
                    placeholder="Amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                />
                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    <option value="">Select a category</option>
                    <option value="All">All</option>
                    <option value="Food">Food</option>
                    <option value="Transport">Transport</option>
                    <option value="Bills">Bills</option>
                    <option value="Others">Others</option>
                </select>

                <button type="submit">Add Expense</button>
            </div>
        </form>
    );
}

export default ExpenseForm;