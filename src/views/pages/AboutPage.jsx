import React, { useState } from 'react';
import './SettingsPageCommon.css';
import { FaChevronLeft, FaChevronRight, FaGithub, FaGlobe } from 'react-icons/fa';
import LanguageModel from '../../models/LanguageModel.js';
import StaticContentPage from './StaticContentPage';

const AboutPage = ({ onBack }) => {
  const [subPage, setSubPage] = useState(null);
  const isVi = LanguageModel.getCurrentLanguage() === 'vi';

  const contents = {
    terms: {
      title: isVi ? 'Điều khoản sử dụng' : 'Terms of Use',
      body: isVi ? 
        `Chào mừng bạn đến với MoneyNote. Bằng việc sử dụng ứng dụng, bạn đồng ý với các điều khoản sau:
        
        1. Sử dụng cá nhân: Ứng dụng được thiết kế cho mục đích quản lý chi tiêu cá nhân.
        2. Dữ liệu: Bạn chịu trách nhiệm về tính chính xác của dữ liệu nhập vào.
        3. Bản quyền: Mọi thành phần của ứng dụng thuộc sở hữu của đội ngũ phát triển.
        4. Cập nhật: Chúng tôi có quyền cập nhật các tính năng và điều khoản mà không cần báo trước.` :
        `Welcome to MoneyNote. By using this app, you agree to the following terms:
        
        1. Personal Use: The app is designed for personal expense management.
        2. Data: You are responsible for the accuracy of the data you enter.
        3. Copyright: All app components are owned by the development team.
        4. Updates: We reserve the right to update features and terms without prior notice.`
    },
    privacy: {
      title: isVi ? 'Chính sách bảo mật' : 'Privacy Policy',
      body: isVi ?
        `Chúng tôi coi trọng quyền riêng tư của bạn:
        
        1. Lưu trữ ngoại tuyến: Toàn bộ dữ liệu tài chính của bạn chỉ được lưu trữ trực tiếp trên thiết bị của bạn.
        2. Không thu thập: Chúng tôi không thu thập, chia sẻ hoặc bán bất kỳ dữ liệu cá nhân nào của bạn cho bên thứ ba.
        3. Quyền kiểm soát: Bạn có quyền xóa toàn bộ dữ liệu bất cứ lúc nào trong phần Cài đặt hệ thống.
        4. Bảo mật: Bạn nên sử dụng các tính năng bảo mật của điện thoại (mật khẩu, vân tay) để bảo vệ dữ liệu trong ứng dụng.` :
        `We value your privacy:
        
        1. Offline Storage: All your financial data is stored directly on your device only.
        2. No Collection: We do not collect, share, or sell any of your personal data to third parties.
        3. Control: You have the right to delete all data at any time in the System Settings.
        4. Security: You should use your phone's security features (password, fingerprint) to protect the data within the app.`
    },
    website: {
      title: 'Official Website',
      body: isVi ?
        `MoneyNote - Giải pháp quản lý tài chính thông minh.
        
        Phiên bản Web chính thức đang được phát triển. 
        Tại đây bạn có thể:
        - Đồng bộ dữ liệu đám mây (Sắp ra mắt).
        - Xem báo cáo chi tiết trên màn hình lớn.
        - Tải về các bản xuất dữ liệu CSV/Excel.
        
        Ghé thăm chúng tôi tại: www.moneynote.example.com` :
        `MoneyNote - Smart financial management solution.
        
        The official Web version is currently under development.
        Here you can:
        - Cloud sync data (Coming soon).
        - View detailed reports on a large screen.
        - Download CSV/Excel data exports.
        
        Visit us at: www.moneynote.example.com`
    },
    github: {
      title: 'GitHub Source',
      body: isVi ?
        `Dự án MoneyNote là một dự án mã nguồn mở.
        
        Chúng tôi hoan nghênh mọi sự đóng góp từ cộng đồng:
        - Báo cáo lỗi (Issue).
        - Đề xuất tính năng mới.
        - Tối ưu hóa mã nguồn (Pull Request).
        
        Repository: github.com/moneynote/app-react-js` :
        `The MoneyNote project is an open-source project.
        
        We welcome all contributions from the community:
        - Bug reporting (Issues).
        - New feature suggestions.
        - Source code optimization (Pull Requests).
        
        Repository: github.com/moneynote/app-react-js`
    }
  };

  if (subPage) {
    return (
      <StaticContentPage 
        title={contents[subPage].title} 
        content={contents[subPage].body} 
        onBack={() => setSubPage(null)} 
      />
    );
  }

  return (
    <div className="settings-detail-page">
      <header className="settings-detail-header">
        <div className="header-left" onClick={onBack}>
          <FaChevronLeft /> <span>{LanguageModel.translate('tab_other')}</span>
        </div>
        <div className="header-title">{LanguageModel.translate('about')}</div>
        <div className="header-right"></div>
      </header>

      <div className="settings-detail-content">
        <div className="about-hero">
            <div className="app-logo-large">
                <img 
                  src="/logo.avif" 
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&w=200&q=80'; }}
                  alt="MoneyNote Logo" 
                />
            </div>
            <div className="app-name-large">MoneyNote</div>
            <div className="app-version">Version 5.1.1 (Build 2026)</div>
        </div>

        <div className="settings-group">
          <div className="settings-group-inner">
            <div className="settings-row clickable" onClick={() => setSubPage('terms')}>
              <div className="row-left">
                <span className="label">{isVi ? 'Điều khoản sử dụng' : 'Terms of Use'}</span>
              </div>
              <div className="row-right">
                <FaChevronRight className="chevron" />
              </div>
            </div>
            <div className="settings-row clickable" onClick={() => setSubPage('privacy')}>
              <div className="row-left">
                <span className="label">{isVi ? 'Chính sách bảo mật' : 'Privacy Policy'}</span>
              </div>
              <div className="row-right">
                <FaChevronRight className="chevron" />
              </div>
            </div>
          </div>
        </div>

        <div className="settings-group">
          <div className="group-label">{isVi ? 'Liên hệ nhà phát triển' : 'Contact Developer'}</div>
          <div className="settings-group-inner">
            <div className="settings-row clickable" onClick={() => setSubPage('website')}>
              <div className="row-left">
                <FaGlobe className="row-icon" />
                <span className="label">Official Website</span>
              </div>
              <div className="row-right">
                <FaChevronRight className="chevron" />
              </div>
            </div>
            <div className="settings-row clickable" onClick={() => setSubPage('github')}>
              <div className="row-left">
                <FaGithub className="row-icon" />
                <span className="label">GitHub</span>
              </div>
              <div className="row-right">
                <FaChevronRight className="chevron" />
              </div>
            </div>
          </div>
        </div>

        <div className="copyright-info">
            © 2026 MoneyNote Team. All rights reserved.
            <br />
            {isVi ? 'Phát triển bởi Đội ngũ Công nghệ DeepMind.' : 'Developed by DeepMind Tech Team.'}
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
