import React from 'react';
import type { SlideProps } from '../types';
import SlideLayout from '../components/SlideLayout';
import { ShieldCheck, Smartphone, Search } from 'lucide-react';

const Slide23MFAImpl: React.FC<SlideProps> = (props) => {
  return (
    <SlideLayout {...props} chapter="ch4" chapterLabel="Chương 4 · Triển khai thực tế">
      <h2 className="slide-title">Triển khai Multi-Factor Authentication</h2>
      <p className="slide-subtitle">Thực thi nguyên tắc Verify explicitly cho toàn bộ users (4.3)</p>

      <div className="grid-2" style={{ flex: 1, gap: 20 }}>
        {/* Config */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="card" style={{ borderTop: '4px solid var(--ch4)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--ch4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <ShieldCheck size={18} color="#fff" />
              </div>
              <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--text)' }}>Cấu hình Authentication Methods</div>
            </div>

            <div style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.6, marginBottom: 16 }}>
              Vào <strong style={{ color: 'var(--text)' }}>Microsoft Entra ID → Protection → Authentication methods</strong>. Bật các phương thức được phép sử dụng trong tenant.
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { name: 'Microsoft Authenticator', desc: 'Push notification / OTP (Khuyến nghị)', icon: <Smartphone size={16} /> },
                { name: 'Text message (SMS)', desc: 'Mã xác thực gửi qua tin nhắn', icon: <Smartphone size={16} /> },
                { name: 'Voice call', desc: 'Cuộc gọi xác nhận tự động', icon: <Smartphone size={16} /> },
              ].map(method => (
                <div key={method.name} style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'var(--surface-2)', padding: '10px 14px', borderRadius: 8, border: '1px solid var(--border)' }}>
                  <div style={{ color: 'var(--ch4)' }}>{method.icon}</div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)', marginBottom: 2 }}>{method.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-3)' }}>{method.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Enforcement */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="card bordered-left" style={{ borderLeftColor: 'var(--purple)', height: '100%', padding: '24px 20px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 15, fontWeight: 800, color: 'var(--text)', marginBottom: 14 }}>Thực thi MFA (Enforcement)</div>
            
            <ul className="bullet-list" style={{ gap: 14, marginBottom: 20 }}>
              <li>
                <span className="bullet-dot purple" style={{ marginTop: 6 }} />
                <span>
                  <strong style={{ color: 'var(--text)' }}>Tắt Security Defaults:</strong> 
                  <br />Nhóm không dùng Security defaults mặc định của Azure vì nó kém linh hoạt và không áp dụng được theo từng nhóm đối tượng cụ thể.
                </span>
              </li>
              <li>
                <span className="bullet-dot teal" style={{ marginTop: 6 }} />
                <span>
                  <strong style={{ color: 'var(--text)' }}>MFA Registration Campaign:</strong> 
                  <br />Yêu cầu tất cả user phải đăng ký MFA thông qua Microsoft Authenticator ngay trong lần đăng nhập đầu tiên vào hệ thống.
                </span>
              </li>
              <li>
                <span className="bullet-dot ch1" style={{ marginTop: 6 }} />
                <span>
                  <strong style={{ color: 'var(--text)' }}>Thực thi qua Conditional Access:</strong> 
                  <br />MFA được trigger bởi các policy CA01 (cho Admin) và CA03 (cho All Users).
                </span>
              </li>
            </ul>

            <div className="highlight" style={{ marginTop: 'auto', display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <div style={{ marginTop: 2, flexShrink: 0 }}><Search size={16} color="var(--azure-bright)" /></div>
              <div>
                <strong>Audit:</strong> Quản trị viên có thể theo dõi tiến độ đăng ký MFA của user thông qua dashboard <em>Authentication methods activity</em>.
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
};

export default Slide23MFAImpl;
