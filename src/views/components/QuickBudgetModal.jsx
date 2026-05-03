import React, { useState, useEffect } from 'react';
import './QuickBudgetModal.css';

export default function QuickBudgetModal({ category, currentBudget, onSave, onClose }) {
  const [value, setValue] = useState(currentBudget || '');

  useEffect(() => {
    setValue(currentBudget || '');
  }, [currentBudget]);

  const handleSave = () => {
    onSave(category.id, value);
    onClose();
  };

  if (!category) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Đặt ngân sách cho</h3>
          <p className="cat-name-display">{category.name}</p>
        </div>
        
        <div className="modal-body">
          <div className="input-group">
            <input 
              type="number" 
              className="budget-input"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="0"
              autoFocus
            />
            <span className="currency-suffix">.000 đ</span>
          </div>
          <p className="input-hint">Nhập số tiền bạn muốn giới hạn chi tiêu</p>
        </div>

        <div className="modal-footer">
          <button className="cancel-btn" onClick={onClose}>Hủy</button>
          <button className="confirm-btn" onClick={handleSave}>Cập nhật</button>
        </div>
      </div>
    </div>
  );
}
