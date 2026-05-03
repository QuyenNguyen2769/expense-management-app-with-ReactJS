import React from 'react';
import './RecurringView.css';
import { FaChevronLeft, FaPlus } from 'react-icons/fa';

const RecurringListView = ({ onBack, onAdd }) => {
  return (
    <div className="recurring-page">
      <header className="recurring-header">
        <div className="header-left" onClick={onBack}>
          <FaChevronLeft className="back-icon" />
          <span>Cài đặt cơ...</span>
        </div>
        <span className="title">Thu chi cố định</span>
        <div className="header-right">
          <span className="edit-text disabled">Chỉnh sửa</span>
          <FaPlus className="add-icon" onClick={onAdd} />
        </div>
      </header>

      <div className="recurring-content empty">
        {/* Danh sách trống */}
      </div>
    </div>
  );
};

export default RecurringListView;
