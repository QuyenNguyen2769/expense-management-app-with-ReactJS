import React, { useState } from 'react';
import './TransactionList.css';

export default function TransactionList({ transactions }) {
    const [subTab, setSubTab] = useState('expense'); // 'expense' or 'income'

    // Lọc giao dịch
    const filtered = transactions.filter(t => t.type === subTab);

    // Sort by date (mới nhất lên trên)
    filtered.sort((a, b) => new Date(b.date) - new Date(a.date));

    const formatCurrency = (val) => {
        return new Intl.NumberFormat('vi-VN').format(Math.abs(val)) + 'đ';
    };

    const getCategoryName = (id, type) => {
        const expenseCats = {
            '1': 'Ăn uống', '2': 'Chi tiêu hàng ngày', '3': 'Quần áo',
            '4': 'Mỹ phẩm', '5': 'Phí giao lưu', '6': 'Y tế',
            '7': 'Giáo dục', '8': 'Tiền điện', '9': 'Đi lại',
            '10': 'Phí liên lạc', '11': 'Tiền nhà', '12': 'mua đồ dùng',
            '13': 'Túi vợ', '14': 'nguy hiểm', '15': 'thuê phòng học'
        };
        const incomeCats = {
            'inc_1': 'Tiền lương', 'inc_2': 'Tiền phụ cấp', 'inc_3': 'Tiền thưởng',
            'inc_4': 'Thu nhập phụ', 'inc_5': 'Đầu tư', 'inc_6': 'Thu nhập tạm thời',
            'inc_7': 'tiền chung'
        };
        if (type === 'expense') return expenseCats[id] || 'Khác';
        if (type === 'income') return incomeCats[id] || 'Khác';
        return 'Khác';
    };

    return (
        <div className="transaction-list-container">
            <div className="list-tabs">
                <div 
                    className={`list-tab ${subTab === 'expense' ? 'active expense' : ''}`}
                    onClick={() => setSubTab('expense')}
                >
                    Chi tiêu
                </div>
                <div 
                    className={`list-tab ${subTab === 'income' ? 'active income' : ''}`}
                    onClick={() => setSubTab('income')}
                >
                    Thu nhập
                </div>
            </div>

            <div className="list-content">
                {filtered.length === 0 ? (
                    <div className="empty-message">Không có giao dịch nào</div>
                ) : (
                    filtered.map(t => (
                        <div key={t.id} className="transaction-item">
                            <div className="transaction-info">
                                <div className="transaction-date">{t.date}</div>
                                <div className="transaction-category-name">{getCategoryName(t.categoryId, t.type)}</div>
                                {t.note && <p className="transaction-small-note">{t.note}</p>}
                            </div>
                            <div className={`transaction-amount ${t.type === 'expense' ? 'expense-color' : 'income-color'}`}>
                                {t.type === 'expense' ? '-' : '+'}{formatCurrency(t.amount)}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
