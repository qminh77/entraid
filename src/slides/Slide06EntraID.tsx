import React from 'react';
import type { SlideProps } from '../types';
import SlideLayout from '../components/SlideLayout';
import { ArrowRight, RefreshCw } from 'lucide-react';

const Slide06EntraID: React.FC<SlideProps> = (props) => {
  const timeline = [
    { year: 'Trước 2023', label: 'Azure Active Directory', desc: 'Dịch vụ quản lý danh tính dựa trên cloud, hỗ trợ xác thực cho Azure. Mô hình "directory-centric".' },
    { year: 'Mở rộng', label: 'Tích hợp toàn diện', desc: 'Phát triển thành nền tảng IAM hoàn chỉnh, tích hợp Microsoft 365, ứng dụng bên thứ ba và hybrid.' },
    { year: '2023', label: 'Microsoft Entra ID', desc: 'Đổi tên chính thức. "Entra" = tiếp cận. Không giới hạn hệ sinh thái Azure. Mô hình "identity-centric".' },
  ];

  const components = [
    { name: 'Users', desc: 'Đại diện cá nhân trong tổ chức, nền tảng xác thực và quản lý danh tính', color: 'var(--ch1)' },
    { name: 'Groups', desc: 'Gom users cùng chức năng, gán quyền tập trung thay vì từng người riêng lẻ', color: 'var(--ch2)' },
    { name: 'Applications', desc: 'Identity Provider (IdP) — cấp token, hỗ trợ SSO cho mọi ứng dụng', color: 'var(--teal)', textColor: '#000' },
    { name: 'Devices', desc: 'Quản lý trạng thái thiết bị (registered/joined) — yếu tố quan trọng trong Zero Trust', color: 'var(--ch4)' },
  ];

  return (
    <SlideLayout {...props} chapter="ch2" chapterLabel="Chương 2 · Cơ sở lý thuyết">
      <h2 className="slide-title">Microsoft Entra ID — Tổng quan</h2>
      <p className="slide-subtitle">Lịch sử phát triển và các thành phần chính của nền tảng IAM hàng đầu của Microsoft</p>

      <div className="grid-2" style={{ flex: 1, gap: 20 }}>
        {/* Timeline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-3)', marginBottom: 2, display: 'flex', alignItems: 'center', gap: 6 }}>
            <RefreshCw size={12} /> Lịch sử phát triển
          </div>

          {timeline.map((item, i) => (
            <div key={i} style={{ display: 'flex', gap: 14 }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ background: 'var(--ch2)', color: '#fff', borderRadius: 6, padding: '4px 10px', fontSize: 11, fontWeight: 800, whiteSpace: 'nowrap' }}>{item.year}</div>
                {i < timeline.length - 1 && <div style={{ width: 2, flex: 1, background: 'var(--border)', marginTop: 4 }} />}
              </div>
              <div className="card" style={{ flex: 1, marginBottom: 0, borderTop: 'none', padding: '12px 14px' }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)', marginBottom: 4 }}>{item.label}</div>
                <div style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.6 }}>{item.desc}</div>
              </div>
            </div>
          ))}

          <div className="highlight purple" style={{ marginTop: 4 }}>
            <strong>Thay đổi chiến lược:</strong> Từ "directory-centric" sang <strong>"identity-centric"</strong> — danh tính người dùng là trung tâm, không phụ thuộc cấu trúc domain.
          </div>
        </div>

        {/* Components */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-3)', marginBottom: 2 }}>Các thành phần chính</div>

          {components.map((comp) => (
            <div key={comp.name} style={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: 10,
              padding: '14px 16px',
              display: 'flex',
              gap: 14,
              alignItems: 'flex-start',
            }}>
              <div style={{ background: comp.color, borderRadius: 6, padding: '5px 12px', fontSize: 12, fontWeight: 800, color: comp.textColor || '#fff', flexShrink: 0 }}>
                {comp.name}
              </div>
              <div style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.6, paddingTop: 3 }}>{comp.desc}</div>
            </div>
          ))}

          <div className="card" style={{ background: 'var(--surface-2)' }}>
            <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-3)', letterSpacing: '0.07em', marginBottom: 10 }}>Tích hợp</div>
            <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
              {['Microsoft 365', 'Azure Resources', 'SharePoint', 'Teams', 'Exchange Online', '3rd Party Apps'].map((item) => (
                <div key={item} style={{ background: 'var(--azure-dim)', borderRadius: 4, padding: '3px 10px', fontSize: 11, color: '#90caff', fontWeight: 600 }}>
                  {item}
                </div>
              ))}
              <ArrowRight size={14} color="var(--text-3)" />
              <div style={{ fontSize: 12, color: 'var(--text-3)' }}>Single Sign-On</div>
            </div>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
};

export default Slide06EntraID;
