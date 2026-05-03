import React, { useState } from 'react';
import './CreateCategoryPage.css';
import { FaChevronLeft, FaStar } from 'react-icons/fa';
import { renderIcon } from '../../utils/IconHelper.jsx';

const COLORS = [
  '#ffb74d', '#81c784', '#64b5f6', '#f06292', '#ffd54f', '#4fc3f7', 
  '#e57373', '#ba68c8', '#4db6ac', '#aed581', '#90a4ae', '#8d6e63'
];

const ICONS = [
  'FaUtensils', 'FaPumpSoap', 'FaTshirt', 'FaMagic', 'FaGlassCheers', 
  'FaPills', 'FaBook', 'FaFaucet', 'FaTrain', 'FaMobileAlt', 'FaHome', 
  'FaShoppingCart', 'FaFemale', 'FaShip', 'FaStar', 'FaWallet', 'FaPiggyBank', 
  'FaGift', 'FaMoneyBillWave', 'FaCoins', 'FaHandHoldingUsd'
];

const CreateCategoryPage = ({ onBack, onSave }) => {
  const [type, setType] = useState('expense');
  const [name, setName] = useState('');
  const [selectedColor, setSelectedColor] = useState(COLORS[0]);
  const [selectedIcon, setSelectedIcon] = useState(ICONS[0]);

  const handleSave = () => {
    if (!name.trim()) return;
    onSave({
      type,
      name: name.trim(),
      icon: selectedIcon,
      color: selectedColor
    });
    onBack();
  };

  return (
    <div className="create-cat-page">
      <header className="create-cat-header">
        <div className="header-left" onClick={onBack}>Hủy</div>
        <div className="header-title">Thêm danh mục</div>
        <div 
          className={`header-right ${!name.trim() ? 'disabled' : ''}`} 
          onClick={handleSave}
        >
          Lưu
        </div>
      </header>

      <div className="create-cat-content">
        {/* Live Preview Section */}
        <div className="preview-section">
          <div className="preview-circle" style={{ backgroundColor: selectedColor }}>
            {renderIcon(selectedIcon)}
          </div>
          <div className="preview-name">{name || 'Tên danh mục'}</div>
        </div>

        {/* Input Form */}
        <div className="ios-input-group">
          <div className="type-switcher-row">
            <div className="segmented-control-mini">
              <button 
                className={type === 'expense' ? 'active' : ''} 
                onClick={() => setType('expense')}
              >
                Chi tiêu
              </button>
              <button 
                className={type === 'income' ? 'active' : ''} 
                onClick={() => setType('income')}
              >
                Thu nhập
              </button>
            </div>
          </div>
          
          <div className="input-row-minimal">
            <input 
              type="text" 
              placeholder="Nhập tên danh mục..." 
              value={name} 
              onChange={(e) => setName(e.target.value)}
              autoFocus
            />
          </div>
        </div>

        {/* Color Palette */}
        <div className="selection-label">Màu sắc</div>
        <div className="color-grid">
          {COLORS.map(color => (
            <div 
              key={color} 
              className={`color-item ${selectedColor === color ? 'active' : ''}`}
              style={{ backgroundColor: color }}
              onClick={() => setSelectedColor(color)}
            />
          ))}
        </div>

        {/* Icon Grid */}
        <div className="selection-label">Biểu tượng</div>
        <div className="icon-grid">
          {ICONS.map(icon => (
            <div 
              key={icon} 
              className={`icon-item ${selectedIcon === icon ? 'active' : ''}`}
              onClick={() => setSelectedIcon(icon)}
              style={{ color: selectedIcon === icon ? selectedColor : '#8e8e93' }}
            >
              {renderIcon(icon)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CreateCategoryPage;
