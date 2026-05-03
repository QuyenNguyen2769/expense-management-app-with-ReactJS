import React from 'react';
import './CategoryPickerModal.css'; // Dùng chung style với Category Picker

const SelectionPickerModal = ({ isOpen, onClose, options, selectedOption, onSelect, title }) => {
  if (!isOpen) return null;

  return (
    <div className="picker-overlay" onClick={onClose}>
      <div className="picker-container" onClick={(e) => e.stopPropagation()}>
        <div className="picker-header">
          <button className="picker-btn cancel" onClick={onClose}>Bỏ qua</button>
          <div className="picker-title">{title}</div>
          <button className="picker-btn ok" onClick={onClose}>OK</button>
        </div>
        <div className="picker-content">
          {options.map((opt) => (
            <div 
              key={opt.value} 
              className={`picker-item ${selectedOption === opt.value ? 'selected' : ''}`}
              onClick={() => onSelect(opt.value)}
            >
              <span className="cat-name">{opt.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SelectionPickerModal;
