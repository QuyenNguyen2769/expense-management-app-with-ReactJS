import React from 'react';
import './CategoryPickerModal.css';
import { renderIcon } from '../../utils/IconHelper.jsx';

const CategoryPickerModal = ({ isOpen, onClose, categories, selectedCategory, onSelect }) => {
  if (!isOpen) return null;

  return (
    <div className="picker-overlay" onClick={onClose}>
      <div className="picker-container" onClick={(e) => e.stopPropagation()}>
        <div className="picker-header">
          <button className="picker-btn cancel" onClick={onClose}>Bỏ qua</button>
          <button className="picker-btn ok" onClick={onClose}>OK</button>
        </div>
        <div className="picker-content">
          {categories.map((cat) => (
            <div 
              key={cat.id} 
              className={`picker-item ${selectedCategory?.id === cat.id ? 'selected' : ''}`}
              onClick={() => onSelect(cat)}
            >
              <span className="cat-icon-frame" style={{ color: cat.color }}>
                 {renderIcon(cat.icon)}
              </span>
              <span className="cat-name">{cat.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryPickerModal;
