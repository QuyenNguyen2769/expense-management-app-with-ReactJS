import React, { useState, useEffect } from 'react';
import './CategorySelector.css';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';
import CategoryModel from '../../models/CategoryModel';
import LanguageModel from '../../models/LanguageModel.js';
import { renderIcon } from '../../utils/IconHelper.jsx';

export default function CategorySelector({ categoryId, onCategorySelect, transactionType = 'expense' }) {
    // Lấy danh sách danh mục từ Model thay vì state nội bộ
    const [categories, setCategories] = useState(CategoryModel.getCategories(transactionType));

    // Cập nhật danh sách khi loại giao dịch (chi tiêu/thu nhập) thay đổi hoặc khi component được mount lại
    useEffect(() => {
        setCategories(CategoryModel.getCategories(transactionType));
    }, [transactionType]);

    const currentCat = categories.find(c => c.id === categoryId);

    return (
        <div className='category-container'>
            <div className='category-header'>{LanguageModel.translate('category')}</div>
            <div className='category-grid'>
                {categories.map(cat => (
                    <div 
                        key={cat.id} 
                        className={`category-item ${categoryId === cat.id ? 'active' : ''}`}
                        onClick={() => onCategorySelect(cat.id)}
                    >
                        <div className='category-icon' style={{ color: cat.color }}>
                            {renderIcon(cat.icon)}
                        </div>
                        <div className='category-name'>{LanguageModel.translateCategory(cat.name)}</div>
                    </div>
                ))}
                
                {/* Nút Thêm Mới - Có thể giữ lại hoặc ẩn đi tùy ý bạn */}
                <div className='category-item add-btn' style={{ display: 'none' }}>
                    <div className='category-icon' style={{ color: '#bbb' }}>
                        <FaPlus />
                    </div>
                    <div className='category-name' style={{ color: '#888' }}>Thêm mới</div>
                </div>
            </div>

            {/* Thanh công cụ Sửa/Xóa cho mục đang chọn */}
            {currentCat && (
                <div className="category-action-bar">
                    <span onClick={() => {}}>
                        <FaEdit /> {LanguageModel.translate('edit') || 'Sửa'}
                    </span>
                    <span onClick={() => {}} className="action-delete">
                        <FaTrash /> {LanguageModel.translate('delete')}
                    </span>
                </div>
            )}
        </div>
    );
}
