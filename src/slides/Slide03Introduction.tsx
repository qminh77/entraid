import React from 'react';
import type { SlideProps } from '../types';
import SlideLayout from '../components/SlideLayout';
import { AlertTriangle, Globe, Wifi, UserX } from 'lucide-react';

const Slide03Introduction: React.FC<SlideProps> = (props) => {
  return (
    <SlideLayout {...props} chapter="ch1" chapterLabel="Chương 1 · Giới thiệu">
      <h2 className="slide-title">Lý do chọn đề tài</h2>
      <p className="slide-subtitle">Bối cảnh bảo mật trong kỷ nguyên điện toán đám mây</p>

      <div className="grid-2" style={{ flex: 1, gap: 20 }}>
        {/* Left: Context */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="card bordered-left" style={{ borderLeftColor: 'var(--ch1)' }}>
            <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <div className="icon-box azure"><Globe size={20} color="#90caff" /></div>
              <div>
                <div className="card-title">Chuyển dịch sang Cloud</div>
                <div className="card-body">
                  Doanh nghiệp hiện đại đang dần chuyển sang hệ thống điện toán đám mây, người dùng có thể truy cập từ <strong style={{ color: 'var(--text)' }}>bất kỳ đâu, bất kỳ thiết bị nào</strong>.
                </div>
              </div>
            </div>
          </div>

          <div className="card bordered-left" style={{ borderLeftColor: 'var(--red)' }}>
            <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <div className="icon-box red"><AlertTriangle size={20} color="#ff9999" /></div>
              <div>
                <div className="card-title">Nguy cơ bảo mật gia tăng</div>
                <div className="card-body">
                  Rủi ro bảo mật tăng cao đặc biệt là <strong style={{ color: 'var(--text)' }}>truy cập trái phép, đánh cắp tài khoản</strong> và lộ dữ liệu quan trọng trong môi trường phân tán.
                </div>
              </div>
            </div>
          </div>

          <div className="card bordered-left" style={{ borderLeftColor: 'var(--orange)' }}>
            <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <div className="icon-box orange"><Wifi size={20} color="#ffc080" /></div>
              <div>
                <div className="card-title">Hạn chế của mô hình truyền thống</div>
                <div className="card-body">
                  Mô hình bảo mật truyền thống (perimeter-based) không còn đáp ứng khi nhân viên làm việc từ xa, sử dụng Wi-Fi công cộng và nhiều thiết bị khác nhau.
                </div>
              </div>
            </div>
          </div>

          <div className="card bordered-left" style={{ borderLeftColor: 'var(--purple)' }}>
            <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <div className="icon-box purple"><UserX size={20} color="#c4b8ff" /></div>
              <div>
                <div className="card-title">Nhu cầu về IAM hiện đại</div>
                <div className="card-body">
                  Doanh nghiệp cần chuyển sang <strong style={{ color: 'var(--text)' }}>mô hình Zero Trust</strong> — không tin tưởng bất kỳ truy cập nào nếu chưa được xác minh đầy đủ.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Why Entra ID */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ background: 'var(--azure)', borderRadius: 10, padding: '20px 22px' }}>
            <div style={{ fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#90caff', marginBottom: 10 }}>Tại sao chọn Microsoft Entra ID?</div>
            <div style={{ fontSize: 14, color: '#fff', lineHeight: 1.7, fontWeight: 500 }}>
              Microsoft Entra ID là nền tảng IAM nổi bật,
              được sử dụng rộng rãi trong các doanh nghiệp
              nhờ khả năng quản lý tập trung và tích hợp
              mạnh mẽ với hệ sinh thái Microsoft.
            </div>
          </div>

          <div className="card">
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)', marginBottom: 14, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Tính năng nổi bật</div>
            <ul className="bullet-list">
              {[
                { text: 'Multi-Factor Authentication (MFA)', color: 'purple' },
                { text: 'Conditional Access Policy', color: '' },
                { text: 'Role-Based Access Control (RBAC)', color: 'teal' },
                { text: 'Privileged Identity Management (PIM)', color: 'purple' },
                { text: 'Entra ID Protection (Risk-based)', color: 'orange' },
                { text: 'B2B Collaboration (External Guests)', color: 'teal' },
              ].map((item) => (
                <li key={item.text}>
                  <span className={`bullet-dot ${item.color}`} />
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="highlight">
            <strong>Kết luận:</strong> Nhóm chọn đề tài "Thiết kế hệ thống IAM trên Microsoft Entra ID" nhằm nghiên cứu và triển khai thực tế trong môi trường doanh nghiệp hiện đại.
          </div>
        </div>
      </div>
    </SlideLayout>
  );
};

export default Slide03Introduction;
