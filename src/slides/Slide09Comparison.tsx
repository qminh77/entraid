import React from 'react';
import type { SlideProps } from '../types';
import SlideLayout from '../components/SlideLayout';
import { X, Check } from 'lucide-react';

const Slide09Comparison: React.FC<SlideProps> = (props) => {
  const traditionalItems = [
    'Dựa trên "vùng tin cậy" (perimeter)',
    'Bên trong mạng LAN = đáng tin cậy',
    'Firewall, VPN bảo vệ ranh giới',
    '"Once inside, trusted forever"',
    'Kẻ tấn công vào được có thể di chuyển ngang tự do',
    'Không phù hợp với remote work & cloud',
    'Không xác thực liên tục sau đăng nhập',
    'Phụ thuộc vào vị trí vật lý / mạng nội bộ',
  ];

  const zeroTrustItems = [
    'Loại bỏ hoàn toàn khái niệm "vùng tin cậy"',
    'Mọi truy cập đều phải được xác minh liên tục',
    'Không phân biệt "bên trong" hay "bên ngoài"',
    '"Never trust, always verify"',
    'Phát hiện và chặn lateral movement ngay lập tức',
    'Phù hợp hoàn toàn với remote work & multi-cloud',
    'Continuous Access Evaluation (CAE) theo dõi session',
    'Dựa trên danh tính, không phụ thuộc vị trí',
  ];

  return (
    <SlideLayout {...props} chapter="ch2" chapterLabel="Chương 2 · Cơ sở lý thuyết">
      <h2 className="slide-title">Zero Trust vs. Bảo mật truyền thống</h2>
      <p className="slide-subtitle">So sánh trực tiếp hai mô hình — hiểu rõ tại sao Zero Trust là tiêu chuẩn bảo mật hiện đại</p>

      <div className="comparison" style={{ flex: 1, marginBottom: 16 }}>
        <div className="comparison-col">
          <div className="comparison-heading" style={{ color: 'var(--red)', borderBottomColor: 'var(--red)33' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <X size={16} color="var(--red)" /> Mô hình Truyền thống
            </span>
          </div>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {traditionalItems.map((item) => (
              <li key={item} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 13.5, color: 'var(--text-2)', lineHeight: 1.5 }}>
                <X size={14} color="var(--red)" style={{ flexShrink: 0, marginTop: 2 }} />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="comparison-col">
          <div className="comparison-heading" style={{ color: 'var(--green)', borderBottomColor: 'var(--green)33' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Check size={16} color="var(--green)" /> Mô hình Zero Trust
            </span>
          </div>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {zeroTrustItems.map((item) => (
              <li key={item} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 13.5, color: 'var(--text-2)', lineHeight: 1.5 }}>
                <Check size={14} color="var(--green)" style={{ flexShrink: 0, marginTop: 2 }} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="highlight green">
        <strong>Kết luận nhóm:</strong> Zero Trust đặc biệt phù hợp với môi trường làm việc hiện đại — nhân viên làm việc từ xa, laptop cá nhân, Wi-Fi công cộng, kết nối nhiều ứng dụng đám mây. Áp dụng Zero Trust giúp giảm thiểu rủi ro đáng kể khi các cuộc tấn công ngày càng nhắm vào danh tính người dùng.
      </div>
    </SlideLayout>
  );
};

export default Slide09Comparison;
