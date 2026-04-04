import React from 'react';
import type { SlideProps } from '../types';
import SlideLayout from '../components/SlideLayout';
import { Key, Unlock, LogIn, Smartphone, Globe } from 'lucide-react';

const Slide10AuthConcepts: React.FC<SlideProps> = (props) => {
  return (
    <SlideLayout {...props} chapter="ch2" chapterLabel="Chương 2 · Cơ sở lý thuyết">
      <h2 className="slide-title">Các khái niệm cốt lõi trong IAM</h2>
      <p className="slide-subtitle">Authentication, Authorization, SSO và Multi-Factor Authentication</p>

      <div className="grid-2" style={{ flex: 1, gap: 20 }}>
        {/* Left column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* Auth vs Authz */}
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '18px 20px' }}>
            <div style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--text-3)', marginBottom: 14 }}>Hai khái niệm cốt lõi</div>
            <div style={{ display: 'flex', gap: 12 }}>
              <div style={{ flex: 1, background: 'var(--azure-dim)', border: '1px solid var(--azure-bright)33', borderRadius: 8, padding: '14px 16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <Key size={16} color="#90caff" />
                  <div style={{ fontWeight: 800, fontSize: 13, color: '#90caff' }}>Authentication</div>
                </div>
                <div style={{ fontSize: 13, color: '#c8e8ff', lineHeight: 1.6 }}>
                  <strong style={{ display: 'block', marginBottom: 4, fontSize: 14 }}>"Bạn là ai?"</strong>
                  Kiểm tra thông tin đăng nhập (username, password, MFA...) để xác thực danh tính người dùng.
                </div>
              </div>
              <div style={{ flex: 1, background: 'var(--purple-dim)', border: '1px solid var(--purple)33', borderRadius: 8, padding: '14px 16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <Unlock size={16} color="#c4b8ff" />
                  <div style={{ fontWeight: 800, fontSize: 13, color: '#c4b8ff' }}>Authorization</div>
                </div>
                <div style={{ fontSize: 13, color: '#ddd5ff', lineHeight: 1.6 }}>
                  <strong style={{ display: 'block', marginBottom: 4, fontSize: 14 }}>"Bạn được làm gì?"</strong>
                  Kiểm tra quyền hạn đã cấp. Authentication ≠ toàn quyền — cần kết hợp cả hai chặt chẽ.
                </div>
              </div>
            </div>

            <div style={{ marginTop: 12, background: 'var(--surface-2)', borderRadius: 6, padding: '10px 14px', fontSize: 13, color: 'var(--text-2)', lineHeight: 1.6 }}>
              <strong style={{ color: 'var(--text)' }}>Ví dụ từ đồ án:</strong> User xác thực thành công nhưng nếu được cấp Owner ở Subscription level thì vẫn có thể gây thiệt hại nghiêm trọng → cần cả Authorization chặt chẽ.
            </div>
          </div>

          {/* SSO */}
          <div className="card bordered-left" style={{ borderLeftColor: 'var(--teal)' }}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
              <div className="icon-box teal"><Globe size={18} color="#80e8ff" /></div>
              <div>
                <div className="card-title" style={{ color: 'var(--teal)' }}>Single Sign-On (SSO)</div>
                <div className="card-body">
                  Người dùng chỉ đăng nhập <strong style={{ color: 'var(--text)' }}>một lần</strong> để truy cập Azure Portal, Microsoft 365, Teams, SharePoint, Exchange Online đồng thời — không cần nhập lại mật khẩu.
                </div>
                <div style={{ marginTop: 8, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {['↓ Nguy cơ phishing', '↓ Tái sử dụng mật khẩu yếu', '↑ Trải nghiệm người dùng'].map((t) => (
                    <div key={t} style={{ background: 'var(--teal-dim)', borderRadius: 4, padding: '2px 8px', fontSize: 11, color: '#80e8ff', fontWeight: 600 }}>{t}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right column - MFA */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderTop: '4px solid var(--ch4)', borderRadius: 10, padding: '18px 20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <div className="icon-box green"><Smartphone size={18} color="#6edeb4" /></div>
              <div style={{ fontSize: 15, fontWeight: 800, color: 'var(--text)' }}>Multi-Factor Authentication (MFA)</div>
            </div>

            <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
              {[
                { label: 'Biết', sublabel: 'Something you know', example: 'Password, PIN' },
                { label: 'Có', sublabel: 'Something you have', example: 'Authenticator App, Phone' },
                { label: 'Là', sublabel: 'Something you are', example: 'Fingerprint, Face ID' },
              ].map((factor) => (
                <div key={factor.label} style={{ flex: 1, background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 8, padding: '12px', textAlign: 'center' }}>
                  <div style={{ fontSize: 24, fontWeight: 900, color: 'var(--ch4)', marginBottom: 4 }}>{factor.label}</div>
                  <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>{factor.sublabel}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-2)' }}>{factor.example}</div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)', marginBottom: 4 }}>Trong đồ án — Microsoft Authenticator</div>
              {[
                'Bắt buộc MFA cho tất cả vai trò quản trị (IT-Group)',
                'Bật các phương thức: Authenticator App, Phone, SMS',
                'Yêu cầu đăng ký MFA trong lần đăng nhập đầu tiên',
                'CA Policies thực thi MFA thay vì Security Defaults',
              ].map((item) => (
                <div key={item} style={{ display: 'flex', gap: 8, fontSize: 13, color: 'var(--text-2)', lineHeight: 1.5 }}>
                  <LogIn size={13} color="var(--ch4)" style={{ flexShrink: 0, marginTop: 2 }} />
                  {item}
                </div>
              ))}
            </div>

            <div className="highlight green" style={{ marginTop: 12 }}>
              <strong>Kết quả:</strong> MFA ngăn chặn hiệu quả credential stuffing và phishing — hai hình thức tấn công phổ biến nhất.
            </div>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
};

export default Slide10AuthConcepts;
