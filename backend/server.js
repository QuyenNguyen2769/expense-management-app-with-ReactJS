const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;
const DATA_FILE = path.join(__dirname, 'data.json');
const BUDGET_FILE = path.join(__dirname, 'budget.json');

app.use(cors());
app.use(express.json());

// Load data helper
const loadData = () => {
    try {
        if (!fs.existsSync(DATA_FILE)) {
            fs.writeFileSync(DATA_FILE, JSON.stringify([]));
        }
        const data = fs.readFileSync(DATA_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error("Error reading data:", error);
        return [];
    }
};

// Save data helper
const saveData = (data) => {
    try {
        fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
    } catch (error) {
        console.error("Error writing data:", error);
    }
};

// Load budget helper
const loadBudget = () => {
    try {
        if (!fs.existsSync(BUDGET_FILE)) {
            fs.writeFileSync(BUDGET_FILE, JSON.stringify({ amount: 0 }));
        }
        const data = fs.readFileSync(BUDGET_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error("Error reading budget:", error);
        return { amount: 0 };
    }
};

// Save budget helper
const saveBudget = (data) => {
    try {
        fs.writeFileSync(BUDGET_FILE, JSON.stringify(data, null, 2));
    } catch (error) {
        console.error("Error writing budget:", error);
    }
};

// GET all transactions
app.get('/api/transactions', (req, res) => {
    const transactions = loadData();
    res.json(transactions);
});

// POST a new transaction
app.post('/api/transactions', (req, res) => {
    const transaction = req.body;
    
    // Add simple validation if needed
    if (!transaction || !transaction.id) {
        return res.status(400).json({ error: 'Invalid transaction data' });
    }

    const transactions = loadData();
    transactions.push(transaction);
    saveData(transactions);
    
    res.status(201).json({ message: 'Transaction saved successfully', transaction });
});

// GET statistics by month/year can also be built here, 
// but we just return all transactions like LocalStorage did for simplicity on the frontend to remain unchanged.

// GET budget
app.get('/api/budget', (req, res) => {
    const budget = loadBudget();
    res.json(budget);
});

// POST budget
app.post('/api/budget', (req, res) => {
    const { amount } = req.body;
    if (typeof amount !== 'number') {
        return res.status(400).json({ error: 'Invalid budget amount' });
    }
    saveBudget({ amount });
    res.status(200).json({ message: 'Budget saved successfully', budget: { amount } });
});

app.listen(PORT, () => {
    console.log(`Backend API Server is running on http://localhost:${PORT}`);
});
