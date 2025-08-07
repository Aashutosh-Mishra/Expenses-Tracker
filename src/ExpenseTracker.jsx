import React, { useState } from "react";
import "./ExpenseTracker.css";

const ExpenseTracker = () => {
  const [input, setInput] = useState("");
  const [amount, setAmount] = useState("");
  const [expenses, setExpenses] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  const addExpense = () => {
    if (!input || !amount || parseFloat(amount) <= 0) return;
    const newExpense = {
      id: expenses.length + 1,
      title: input,
      amount: parseFloat(amount),
    };
    setExpenses([...expenses, newExpense]);
    setInput("");
    setAmount("");
  };
  const deleteExpenses = (id) => {
    setExpenses(expenses.filter((item) => item.id !== id));
  };

  return (
    <div className={`main-wrapper ${darkMode ? "dark" : "light"}`}>
      <div className="glass-card">
        <div className="header">
          <h1>Expense Tracker</h1>
          <button className="toggle" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "🌞 Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>

        <div className="input-area">
          <input
            type="text"
            placeholder="Expense title"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <button onClick={addExpense}>Add</button>
        </div>

        <div className="expenses-list">
          {expenses.map((expense) => (
            <div key={expense.id} className="expense-item">
              <span className="title">Title:{expense.title}</span>
              <span className="amount">₹-{expense.amount}</span>
              <button onClick={() => deleteExpenses(expense.id)}>✕</button>
            </div>
          ))}
          {expenses.length === 0 && <p className="empty">No expenses yet.</p>}
        </div>

        <div className="total">
          Total: ₹{expenses.reduce((acc, e) => acc + e.amount, 0).toFixed(2)}
        </div>
      </div>
    </div>
  );
};

export default ExpenseTracker;
