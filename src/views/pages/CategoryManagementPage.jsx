import React, { useState, useEffect } from 'react';
import './CategoryManagement.css';
import { FaChevronLeft, FaChevronRight, FaPlus, FaMinusCircle, FaBars, FaUtensils, FaPumpSoap, FaTshirt, FaMagic, FaGlassCheers, FaPills, FaBook, FaFaucet, FaTrain, FaMobileAlt, FaHome, FaShoppingCart, FaFemale, FaShip, FaStar, FaWallet, FaPiggyBank, FaGift, FaMoneyBillWave, FaCoins, FaHandHoldingUsd } from 'react-icons/fa';
import CategoryModel from '../../models/CategoryModel';

const iconMap = {
  FaUtensils: <FaUtensils />,
  FaPumpSoap: <FaPumpSoap />,
  FaTshirt: <FaTshirt />,
  FaMagic: <FaMagic />,
  FaGlassCheers: <FaGlassCheers />,
  FaPills: <FaPills />,
  FaBook: <FaBook />,
  FaFaucet: <FaFaucet />,
  FaTrain: <FaTrain />,
  FaMobileAlt: <FaMobileAlt />,
  FaHome: <FaHome />,
  FaShoppingCart: <FaShoppingCart />,
  FaFemale: <FaFemale />,
  FaShip: <FaShip />,
  FaStar: <FaStar />,
  FaWallet: <FaWallet />,
  FaPiggyBank: <FaPiggyBank />,
  FaGift: <FaGift />,
  FaMoneyBillWave: <FaMoneyBillWave />,
  FaCoins: <FaCoins />,
  FaHandHoldingUsd: <FaHandHoldingUsd />,
};

const CategoryManagementPage = ({ onBack, onAddCategory }) => {
  const [activeTab, setActiveTab] = useState('expense'); // 'expense' or 'income'
  const [isEditing, setIsEditing] = useState(false);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    setCategories(CategoryModel.getCategories(activeTab));
  }, [activeTab]);

  const handleDelete = (id) => {
    CategoryModel.deleteCategory(activeTab, id);
    setCategories(CategoryModel.getCategories(activeTab));
  };

  return (
    <div className="category-mgmt-page">
      <header className="mgmt-header">
        <FaChevronLeft className="back-icon" onClick={onBack} />
        <div className="tab-switcher">
          <button 
            className={activeTab === 'expense' ? 'active' : ''} 
            onClick={() => {setActiveTab('expense'); setIsEditing(false);}}
          >
            Chi tiêu
          </button>
          <button 
            className={activeTab === 'income' ? 'active' : ''} 
            onClick={() => {setActiveTab('income'); setIsEditing(false);}}
          >
            Thu nhập
          </button>
        </div>
        <button className="edit-btn" onClick={() => setIsEditing(!isEditing)}>
          {isEditing ? 'Hoàn thành' : 'Chỉnh sửa'}
        </button>
      </header>

      <div className="mgmt-content">
        {!isEditing && (
          <div className="add-category-row" onClick={onAddCategory}>
            <span className="label">Thêm danh mục</span>
            <FaChevronRight className="chevron" />
          </div>
        )}

        <div className="category-list">
          {categories.map((cat) => (
            <div key={cat.id} className="category-item">
              <div className="item-left">
                {isEditing && (
                  <FaMinusCircle 
                    className="delete-icon" 
                    onClick={() => handleDelete(cat.id)} 
                  />
                )}
                <div className="cat-icon" style={{ color: cat.color }}>
                  {iconMap[cat.icon] || <FaStar />}
                </div>
                <span className="cat-name">{cat.name}</span>
              </div>
              <div className="item-right">
                {isEditing ? (
                  <FaBars className="reorder-icon" />
                ) : (
                  <FaChevronRight className="chevron" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryManagementPage;
