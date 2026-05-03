import React, { useState } from 'react';
import './RecurringView.css';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import CategoryPickerModal from '../components/CategoryPickerModal';
import SelectionPickerModal from '../components/SelectionPickerModal';
import CategoryModel from '../../models/CategoryModel';
import { renderIcon } from '../../utils/IconHelper.jsx';

const RecurringEditView = ({ onBack, type: initialType = 'expense' }) => {
  const [type, setType] = useState(initialType);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  
  // Trạng thái cho các Picker
  const [isCatPickerOpen, setIsCatPickerOpen] = useState(false);
  const [isRepeatPickerOpen, setIsRepeatPickerOpen] = useState(false);
  
  // Dữ liệu Danh mục
  const categories = CategoryModel.getCategories(type === 'expense' ? 'expense' : 'income');
  const [selectedCategory, setSelectedCategory] = useState(categories[0] || null);

  // Dữ liệu Lặp lại
  const repeatOptions = [
    { label: 'Hàng ngày', value: 'daily' },
    { label: 'Hàng tuần', value: 'weekly' },
    { label: 'Hàng tháng', value: 'monthly' },
    { label: 'Hàng năm', value: 'yearly' },
  ];
  const [repeat, setRepeat] = useState('monthly');

  // Dữ liệu Ngày tháng
  const [startDate, setStartDate] = useState('2026-05-01T17:22');
  const [endDate, setEndDate] = useState('2050-12-31T23:59');

  // Dữ liệu Xử lý cuối tuần
  const weekendOptions = [
    { label: 'Không làm gì', value: 'none' },
    { label: 'Đặt ngày bắt đầu là ngày thường ngay trước', value: 'before' },
    { label: 'Đặt ngày bắt đầu là ngày thường ngay sau', value: 'after' },
  ];
  const [weekendHandling, setWeekendHandling] = useState('none');
  const [isWeekendPickerOpen, setIsWeekendPickerOpen] = useState(false);

  const handleTypeChange = (newType) => {
    setType(newType);
    const newCats = CategoryModel.getCategories(newType === 'expense' ? 'expense' : 'income');
    setSelectedCategory(newCats[0] || null);
  };

  const formatDisplayDate = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    
    // Lấy thứ trong tuần (Vietnamese)
    const days = ['CN', 'Th 2', 'Th 3', 'Th 4', 'Th 5', 'Th 6', 'Th 7'];
    const dayOfWeek = days[date.getDay()];
    
    return `${day}/${month}/${year} (${dayOfWeek})`;
  };

  return (
    <div className="recurring-page">
      <header className="recurring-header pixel-perfect">
        <div className="header-left" onClick={onBack}>
          <FaChevronLeft className="back-icon" />
          <span>Thu chi cố...</span>
        </div>
        
        <div className="segmented-control">
          <button className={`segment ${type === 'expense' ? 'active' : ''}`} onClick={() => handleTypeChange('expense')}>Chi tiêu</button>
          <button className={`segment ${type === 'income' ? 'active' : ''}`} onClick={() => handleTypeChange('income')}>Thu nhập</button>
        </div>

        <div className="header-right">
          <span className={`save-text-ios ${(!title || !amount) ? 'disabled' : ''}`}>Lưu</span>
        </div>
      </header>

      <div className="recurring-content scrollable">
        <div className="ios-list-group">
          <div className="input-row">
            <span className="label">Tiêu đề</span>
            <input type="text" placeholder="Chưa nhập" value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div className="input-row">
            <span className="label">Số tiền</span>
            <input type="number" placeholder="Chưa nhập" value={amount} onChange={(e) => setAmount(e.target.value)} />
          </div>
          <div className="input-row clickable" onClick={() => setIsCatPickerOpen(true)}>
            <span className="label">Danh mục</span>
            <div className="row-right">
              <div className="cat-display">
                {selectedCategory && (
                  <>
                    <span style={{ color: selectedCategory.color, fontSize: '18px', marginRight: '8px' }}>
                      {renderIcon(selectedCategory.icon)}
                    </span>
                    <span>{selectedCategory.name}</span>
                  </>
                )}
              </div>
              <FaChevronRight className="chevron" />
            </div>
          </div>
        </div>

        <div className="ios-list-group">
          <div className="input-row clickable" onClick={() => setIsRepeatPickerOpen(true)}>
            <span className="label">Lặp lại</span>
            <div className="row-right">
              <span className="value-text">{repeatOptions.find(o => o.value === repeat)?.label}</span>
              <FaChevronRight className="chevron" />
            </div>
          </div>
          
          <div className="input-row">
            <span className="label">Bắt đầu</span>
            <div className="row-right date-trigger">
              <input 
                type="datetime-local" 
                className="date-input-hidden" 
                value={startDate} 
                onChange={(e) => setStartDate(e.target.value)} 
              />
              <span className="value-text">{formatDisplayDate(startDate)}</span>
              <FaChevronRight className="chevron" />
            </div>
          </div>

          <div className="input-row">
            <span className="label">Kết thúc</span>
            <div className="row-right date-trigger">
              <input 
                type="datetime-local" 
                className="date-input-hidden" 
                value={endDate} 
                onChange={(e) => setEndDate(e.target.value)} 
              />
              <span className="value-text">{formatDisplayDate(endDate)}</span>
              <FaChevronRight className="chevron" />
            </div>
          </div>

          <div className="input-row clickable" onClick={() => setIsWeekendPickerOpen(true)}>
            <span className="label">Vào thứ bảy và ch...</span>
            <div className="row-right">
              <span className="value-text">{weekendOptions.find(o => o.value === weekendHandling)?.label}</span>
              <FaChevronRight className="chevron" />
            </div>
          </div>
        </div>

        <div className="guidance-text">
          Nếu Ngày kết thúc là "Không", xin lưu ý rằng chi phí cố định sẽ không được hiển thị trên lịch ngay lập tức, trừ khi đó là một ngày tương ứng. Ngược lại, nếu bạn đặt Ngày kết thúc, nó sẽ được hiển thị luôn trên lịch và màn hình báo cáo.
        </div>
      </div>

      <CategoryPickerModal 
        isOpen={isCatPickerOpen}
        onClose={() => setIsCatPickerOpen(false)}
        categories={categories}
        selectedCategory={selectedCategory}
        onSelect={(cat) => {
          setSelectedCategory(cat);
          setIsCatPickerOpen(false);
        }}
      />

      <SelectionPickerModal
        isOpen={isRepeatPickerOpen}
        onClose={() => setIsRepeatPickerOpen(false)}
        options={repeatOptions}
        selectedOption={repeat}
        onSelect={(val) => {
          setRepeat(val);
          setIsRepeatPickerOpen(false);
        }}
        title="Lặp lại"
      />

      <SelectionPickerModal
        isOpen={isWeekendPickerOpen}
        onClose={() => setIsWeekendPickerOpen(false)}
        options={weekendOptions}
        selectedOption={weekendHandling}
        onSelect={(val) => {
          setWeekendHandling(val);
          setIsWeekendPickerOpen(false);
        }}
        title="Vào thứ bảy và chủ nhật"
      />
    </div>
  );
};

export default RecurringEditView;
