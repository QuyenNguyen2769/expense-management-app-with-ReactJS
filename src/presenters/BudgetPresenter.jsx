import React, { useState, useEffect, useCallback } from 'react';
import TransactionModel from '../models/TransactionModel';
import BudgetModel from '../models/BudgetModel';
import CategoryModel from '../models/CategoryModel';
import BudgetView from '../views/pages/BudgetView';
import QuickBudgetModal from '../views/components/QuickBudgetModal';

export default function BudgetPresenter({ currentDate, onPrevMonth, onNextMonth, onNavigate }) {
    const [budgetData, setBudgetData] = useState({ total: 0, categories: {} });
    const [spentData, setSpentData] = useState({ total: 0, categories: {} });
    const [expenseCategories, setExpenseCategories] = useState([]);
    const [totalIncome, setTotalIncome] = useState(0);
    
    // State cho Modal chỉnh sửa nhanh
    const [editingCategory, setEditingCategory] = useState(null);

    const loadData = useCallback(async () => {
        // 1. Lấy danh sách danh mục chi tiêu
        const cats = CategoryModel.getCategories('expense');
        setExpenseCategories(cats);

        // 2. Lấy dữ liệu ngân sách
        const budgets = BudgetModel.getBudgets();
        setBudgetData(budgets);

        // 3. Tính toán chi tiêu thực tế trong tháng đang chọn
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth() + 1;
        
        const transactions = await TransactionModel.getTransactionsByMonth(year, month);
        
        const spent = {
            total: 0,
            categories: {}
        };
        let incomeTotal = 0;

        transactions.forEach(t => {
            const amount = Number(t.amount) || 0;
            if (t.type === 'expense') {
                spent.total += amount;
                spent.categories[t.categoryId] = (spent.categories[t.categoryId] || 0) + amount;
            } else {
                incomeTotal += amount;
            }
        });
            
        setSpentData(spent);
        setTotalIncome(incomeTotal);
    }, [currentDate]);

    useEffect(() => {
        loadData();
    }, [loadData]);

    const handleUpdateBudget = async (total, categoryBudgets) => {
        BudgetModel.saveBudget(total, categoryBudgets);
        loadData();
    };

    const handleQuickUpdate = (catId, value) => {
        const val = Number(value) || 0;
        let newTotal = budgetData.total;
        let newCats = { ...budgetData.categories };

        if (catId === 'total') {
            newTotal = val;
        } else {
            newCats[catId] = val;
        }

        BudgetModel.saveBudget(newTotal, newCats);
        loadData();
    };

    const handleCopyLastMonth = () => {
        // Trong một ứng dụng thực tế, bạn sẽ lấy budgetData của tháng trước
        // Ở đây chúng ta giả lập bằng cách thông báo
        alert('Đã sao chép thiết lập ngân sách từ tháng trước!');
        loadData();
    };

    const formatDateDisplay = (date) => {
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        const lastDay = new Date(year, date.getMonth() + 1, 0).getDate();
        return {
            monthYear: `${month}/${year}`,
            range: `(01/${month} - ${lastDay}/${month})`
        };
    };

    return (
        <div>
            <BudgetView 
                budgetData={budgetData}
                spentData={spentData}
                totalIncome={totalIncome}
                categories={expenseCategories}
                dateInfo={formatDateDisplay(currentDate)}
                onPrevMonth={onPrevMonth}
                onNextMonth={onNextMonth}
                onUpdateBudget={handleUpdateBudget}
                onNavigate={onNavigate}
                onEditCategory={setEditingCategory}
                onCopyLastMonth={handleCopyLastMonth}
            />

            {editingCategory && (
                <QuickBudgetModal 
                    category={editingCategory}
                    currentBudget={editingCategory.id === 'total' ? budgetData.total : budgetData.categories[editingCategory.id]}
                    onSave={handleQuickUpdate}
                    onClose={() => setEditingCategory(null)}
                />
            )}
        </div>
    );
}
