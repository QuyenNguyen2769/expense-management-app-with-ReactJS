import React, { useState } from 'react';
import './HelpPage.css';
import { FaChevronLeft, FaSearch, FaRedoAlt } from 'react-icons/fa';

const HELP_DATA = {
  'Câu hỏi thường gặp': [
    { q: 'MoneyNote có miễn phí không?', a: 'MoneyNote là ứng dụng hoàn toàn miễn phí cho các tính năng cơ bản. Một số tính năng cao cấp có thể yêu cầu nâng cấp Pro trong tương lai.' },
    { q: 'Làm sao để đặt hạn mức chi tiêu?', a: 'Bạn vào tab "Ngân sách", chọn danh mục cần đặt hạn mức và nhập số tiền mong muốn.' },
    { q: 'Dữ liệu của tôi có được bảo mật không?', a: 'Có, toàn bộ dữ liệu được lưu trữ cục bộ trên thiết bị của bạn và không được gửi đi bất cứ đâu.' }
  ],
  'Về Nhập liệu': [
    { q: 'Cách thêm một khoản chi tiêu mới?', a: 'Tại tab "Nhập vào", bạn chọn danh mục, nhập số tiền và nhấn nút "Lưu" ở cuối trang.' },
    { q: 'Làm sao để nhập khoản thu nhập?', a: 'Trong màn hình Nhập vào, bạn nhấn vào nút "Thu nhập" ở thanh gạt phía trên cùng trước khi nhập số tiền.' },
    { q: 'Cách thay đổi ngày khi nhập liệu?', a: 'Bạn nhấn vào ô hiển thị Ngày ở giữa màn hình Nhập vào để chọn ngày mong muốn trong lịch.' }
  ],
  'Về Lịch': [
    { q: 'Các chấm màu trên lịch có ý nghĩa gì?', a: 'Các chấm màu thể hiện ngày đó bạn có phát sinh giao dịch. Màu sắc tương ứng với loại danh mục bạn đã chi.' },
    { q: 'Làm sao để xem chi tiết giao dịch của một ngày?', a: 'Bạn chỉ cần nhấn trực tiếp vào ngày đó trên Lịch, danh sách các giao dịch sẽ hiện ra ở phía dưới.' }
  ],
  'Về Báo cáo': [
    { q: 'Biểu đồ tròn thể hiện điều gì?', a: 'Biểu đồ tròn giúp bạn nhìn nhanh tỷ lệ phần trăm chi tiêu của từng hạng mục trong tháng.' },
    { q: 'Cách xem báo cáo của các tháng trước?', a: 'Bạn sử dụng hai dấu mũi tên trái/phải ở cạnh phần hiển thị tháng để chuyển đổi thời gian.' }
  ],
  'Về Danh mục': [
    { q: 'Cách thêm danh mục chi tiêu mới?', a: 'Vào mục "Khác" -> "Quản lý danh mục" -> Nhấn biểu tượng dấu cộng để tạo mới.' },
    { q: 'Tôi có thể đổi icon cho danh mục không?', a: 'Có, khi tạo hoặc sửa danh mục, bạn có thể chọn từ thư viện hàng trăm icon có sẵn.' }
  ],
  'Về Dữ liệu': [
    { q: 'Cách sao lưu dữ liệu?', a: 'Bạn có thể vào mục "Khác" -> "Sao lưu dữ liệu" để tiến hành lưu trữ dữ liệu lên đám mây.' },
    { q: 'Làm sao để xóa toàn bộ dữ liệu?', a: 'Tính năng này nằm trong phần "Cài đặt cơ bản" -> "Xóa dữ liệu". Hãy cẩn thận vì hành động này không thể hoàn tác.' }
  ],
  'Khác': [
    { q: 'Cách thay đổi tiền tệ?', a: 'Vào mục "Khác" -> "Thay đổi tiền tệ" và chọn đơn vị bạn muốn (VND, USD, EUR...).' },
    { q: 'Làm sao để thay đổi màu chủ đề app?', a: 'Vào mục "Khác" -> "Thay đổi màu chủ đề" để chọn 1 trong 10 màu sắc yêu thích.' }
  ]
};

const HelpPage = ({ onBack }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Câu hỏi thường gặp');
  const [expandedIndex, setExpandedIndex] = useState(null);

  const categories = Object.keys(HELP_DATA);
  
  // Lấy danh sách bài viết dựa trên danh mục được chọn hoặc kết quả tìm kiếm
  const getDisplayArticles = () => {
    if (searchTerm) {
      let results = [];
      categories.forEach(cat => {
        HELP_DATA[cat].forEach(item => {
          if (item.q.toLowerCase().includes(searchTerm.toLowerCase())) {
            results.push(item);
          }
        });
      });
      return results;
    }
    return HELP_DATA[selectedCategory] || [];
  };

  const displayArticles = getDisplayArticles();

  return (
    <div className="help-page">
      <header className="help-header">
        <button className="back-btn" onClick={onBack} style={{ color: 'var(--primary-color)' }}>Hoàn thành</button>
        <span className="title">Trợ giúp</span>
        <button 
          className="contact-btn" 
          style={{ color: 'var(--primary-color)' }}
          onClick={() => window.location.href = 'mailto:quyennguyen2769@gmail.com'}
        >
          Liên hệ
        </button>
      </header>

      <div className="help-hero">
        <div className="hero-content">
          <div className="search-container">
            <FaSearch className="search-icon" />
            <input 
              type="text" 
              placeholder="Tìm kiếm bài viết..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="help-content">
        <div className="category-buttons">
          {categories.map((cat, idx) => (
            <button 
              key={idx} 
              className={`help-cat-btn ${selectedCategory === cat ? 'active' : ''}`}
              style={{ 
                borderColor: 'var(--primary-color)', 
                color: selectedCategory === cat ? '#fff' : 'var(--primary-color)',
                backgroundColor: selectedCategory === cat ? 'var(--primary-color)' : 'transparent'
              }}
              onClick={() => {
                setSelectedCategory(cat);
                setSearchTerm(''); // Xóa tìm kiếm khi chọn danh mục
                setExpandedIndex(null);
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="promoted-section">
          <h3>
            {searchTerm 
              ? `Kết quả cho "${searchTerm}"` 
              : selectedCategory}
          </h3>
          <div className="article-list">
            {displayArticles.map((item, idx) => (
              <div key={idx} className="article-wrapper">
                <div 
                  className={`article-row ${expandedIndex === idx ? 'active' : ''}`}
                  onClick={() => setExpandedIndex(expandedIndex === idx ? null : idx)}
                >
                  <span className="article-text">{item.q}</span>
                  <FaChevronLeft className={`arrow ${expandedIndex === idx ? 'up' : 'down'}`} />
                </div>
                {expandedIndex === idx && (
                  <div className="article-answer animate-fade-in">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
            {displayArticles.length === 0 && (
              <div className="no-results">Không tìm thấy bài viết nào phù hợp.</div>
            )}
          </div>
        </div>
      </div>

      <footer className="help-footer">
          <FaChevronLeft className="footer-icon disabled" />
          <FaChevronLeft className="footer-icon disabled" style={{ transform: 'rotate(180deg)' }} />
          <FaRedoAlt className="footer-icon" style={{ color: 'var(--primary-color)', cursor: 'pointer' }} onClick={() => {setSearchTerm(''); setExpandedIndex(null);}} />
      </footer>
    </div>
  );
};

export default HelpPage;
