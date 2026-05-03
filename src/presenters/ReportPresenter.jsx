import React, { useState, useEffect, useCallback } from 'react';
import ReportView from '../views/pages/ReportView';
import TransactionModel from '../models/TransactionModel';
import CategoryModel from '../models/CategoryModel';
import LanguageModel from '../models/LanguageModel.js';

export default function ReportPresenter({ currentDate, onPrevMonth, onNextMonth }) {
    const [transactions, setTransactions] = useState([]);
    const [expense, setExpense] = useState(0);
    const [income, setIncome] = useState(0);

    const fetchData = useCallback(async () => {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth() + 1;
        
        const transArray = await TransactionModel.getTransactionsByMonth(year, month);

        let totalExp = 0;
        let totalInc = 0;

        transArray.forEach(t => {
            const amount = Number(t.amount) || 0;
            if (t.type === 'expense') totalExp += amount;
            else if (t.type === 'income') totalInc += amount;
        });

        setTransactions(transArray);
        setExpense(totalExp);
        setIncome(totalInc);
    }, [currentDate]);

    useEffect(() => {
        fetchData();
        window.addEventListener('transactionChanged', fetchData);
        return () => window.removeEventListener('transactionChanged', fetchData);
    }, [fetchData]);

    const formatDateDisplay = (date) => {
        const lang = LanguageModel.getCurrentLanguage();
        const month = date.getMonth() + 1;
        const year = date.getFullYear();
        const lastDay = new Date(year, date.getMonth() + 1, 0).getDate();
        
        if (lang === 'en') {
            const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
            return {
                monthYear: `${months[date.getMonth()]} ${year}`,
                range: `(01/${String(month).padStart(2,'0')} - ${lastDay}/${String(month).padStart(2,'0')})`
            };
        } else {
            const mStr = String(month).padStart(2, '0');
            return {
                monthYear: `${mStr}/${year}`,
                range: `(01/${mStr} - ${lastDay}/${mStr})`
            };
        }
    };

    return (
        <ReportView 
            expense={expense}
            income={income}
            total={income - expense}
            transactions={transactions}
            expenseCategories={CategoryModel.getCategories('expense')}
            incomeCategories={CategoryModel.getCategories('income')}
            dateInfo={formatDateDisplay(currentDate)}
            onPrevMonth={onPrevMonth}
            onNextMonth={onNextMonth}
        />
    );
}
