import React, { useState } from 'react';
import './BasicSettingsView.css';
import { 
  FaChevronLeft, FaChevronRight, FaSyncAlt, FaThLarge, 
  FaChartBar, FaCalendarAlt, FaChartPie, FaKeyboard, 
  FaCalendarCheck, FaSortAmountDown, FaThumbtack, FaLock, 
  FaVolumeUp, FaTrashAlt 
} from 'react-icons/fa';

const BasicSettingsView = ({ onBack, onNavigate }) => {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [toggles, setToggles] = useState({
    showBalanceCalendar: false,
    showBalanceReport: false,
    continuousInput: false,
    passcodeLock: false,
    reminder: false
  });

  const handleDeleteData = () => {
    localStorage.clear();
    window.location.reload();
  };

  const handleToggle = (key) => {
    setToggles(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const renderRow = (icon, label, value, showChevron = true, isToggle = false, toggleKey = null, isRed = false, action = null) => (
    <div className="settings-row" onClick={() => action && action()}>
      <div className="row-left">
        <div className="icon" style={{ color: isRed ? '#e74c3c' : '#f39c12' }}>{icon}</div>
        <span className={`label ${isRed ? 'red-text' : ''}`}>{label}</span>
      </div>
      <div className="row-right">
        {value && <span className="value-text">{value}</span>}
        {isToggle && (
          <div 
            className={`toggle-switch ${toggles[toggleKey] ? 'active' : ''}`} 
            onClick={(e) => { e.stopPropagation(); handleToggle(toggleKey); }}
          >
            <div className="toggle-handle"></div>
          </div>
        )}
        {showChevron && !isToggle && <FaChevronRight className="chevron" />}
      </div>
    </div>
  );

  return (
    <div className="basic-settings-page">
      <header className="settings-header">
        <FaChevronLeft className="back-icon" onClick={onBack} />
        <span className="title">Cài đặt cơ bản</span>
        <div className="placeholder"></div>
      </header>

      <div className="settings-content">
        {/* Nhóm 1: Quản lý chi tiêu */}
        <div className="settings-group">
          <div className="group-label">QUẢN LÝ THU CHI</div>
          <div className="settings-group-inner">
            {renderRow(<FaSyncAlt />, 'Chi phí cố định và thu nhập định kì', null, true, false, null, false, () => onNavigate('recurring_list'))}
            {renderRow(<FaThLarge />, 'Thêm danh mục', null, true, false, null, false, () => onNavigate('create_category'))}
            {renderRow(<FaChartBar />, 'Thiết lập số dư ban đầu', null, true, false, null, false, () => onNavigate('initial_balance'))}
          </div>
        </div>

        {/* Nhóm 4: Vùng nguy hiểm */}
        <div className="settings-group">
          <div className="group-label">HỆ THỐNG</div>
          <div className="settings-group-inner">
            {renderRow(<FaTrashAlt />, 'Xóa tất cả dữ liệu', null, true, false, null, true, () => setShowDeleteConfirm(true))}
          </div>
        </div>
      </div>

      {showDeleteConfirm && (
        <div className="modal-overlay">
          <div className="confirm-modal animate-scale-in">
            <div className="modal-title">Xác nhận xóa</div>
            <div className="modal-message">Bạn có chắc chắn muốn xóa tất cả dữ liệu? Hành động này sẽ không thể hoàn tác.</div>
            <div className="modal-actions">
              <button className="btn-cancel" onClick={() => setShowDeleteConfirm(false)}>Hủy</button>
              <button className="btn-delete" onClick={handleDeleteData}>Xóa tất cả</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BasicSettingsView;
