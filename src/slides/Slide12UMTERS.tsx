import React from 'react';
import type { SlideProps } from '../types';
import SlideLayout from '../components/SlideLayout';
import { Building2, Globe, Database, Shield } from 'lucide-react';

const Slide12UMTERS: React.FC<SlideProps> = (props) => {
  const tenantInfo = [
    { label: 'Tên tổ chức', value: 'UMTERS', icon: <Building2 size={14} /> },
    { label: 'Tenant mặc định', value: 'umters.onmicrosoft.com', icon: <Globe size={14} /> },
    { label: 'Custom Domain (Primary)', value: 'nhontrachcfs.edu.vn', icon: <Globe size={14} /> },
    { label: 'Khu vực dữ liệu', value: 'Southeast Asia (Singapore)', icon: <Database size={14} /> },
    { label: 'License', value: 'Entra ID P2 + M365 Business Standard', icon: <Shield size={14} /> },
    { label: 'Loại môi trường', value: 'Cloud-only (không hybrid)', icon: <Database size={14} /> },
  ];

  return (
    <SlideLayout {...props} chapter="ch3" chapterLabel="Chương 3 · Thiết kế hệ thống">
      <h2 className="slide-title">Doanh nghiệp giả lập — UMTERS</h2>
      <p className="slide-subtitle">Công ty công nghệ phần mềm quy mô nhỏ, chuyên phát triển ứng dụng web & mobile cho SME tại Việt Nam</p>

      <div className="grid-2" style={{ flex: 1, gap: 20 }}>
        {/* Left: Tenant info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="card" style={{ borderTop: '4px solid var(--teal)' }}>
            <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--teal)', marginBottom: 14 }}>Thông tin Tenant</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {tenantInfo.map((item) => (
                <div key={item.label} style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '8px 10px', background: 'var(--surface-2)', borderRadius: 6 }}>
                  <div style={{ color: 'var(--teal)', flexShrink: 0 }}>{item.icon}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-3)', minWidth: 140 }}>{item.label}</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', flex: 1 }}>{item.value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="highlight">
            <strong>Mục tiêu cloud-only:</strong> Tập trung hoàn toàn vào áp dụng Zero Trust trong môi trường đám mây thuần túy — phù hợp xu hướng chuyển đổi số. Entra ID là Single Source of Truth cho toàn bộ danh tính.
          </div>
        </div>

        {/* Right: Why UMTERS */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="card">
            <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-3)', marginBottom: 14 }}>Lý do chọn quy mô này</div>
            <ul className="bullet-list" style={{ gap: 10 }}>
              {[
                'Phản ánh thực tế startup và SME hiện đại',
                'Đủ phức tạp để áp dụng đầy đủ tính năng IAM',
                'Dễ quản lý, kiểm soát và kiểm thử các kịch bản',
                'Có đủ 4 nhóm vai trò: Admin, HR, Dev, Guest',
              ].map((item) => (
                <li key={item}><span className="bullet-dot teal" /><span>{item}</span></li>
              ))}
            </ul>
          </div>

          {/* License boxes */}
          <div style={{ display: 'flex', gap: 12 }}>
            <div style={{ flex: 1, background: 'var(--azure-dim)', border: '1px solid var(--azure-bright)33', borderRadius: 10, padding: '16px' }}>
              <div style={{ fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#90caff', marginBottom: 8 }}>Microsoft 365<br />Business Standard</div>
              <div style={{ fontSize: 28, fontWeight: 900, color: '#fff' }}>22</div>
              <div style={{ fontSize: 11, color: '#90caff' }}>giấy phép đã cấp phát</div>
            </div>
            <div style={{ flex: 1, background: 'var(--purple-dim)', border: '1px solid var(--purple)33', borderRadius: 10, padding: '16px' }}>
              <div style={{ fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#c4b8ff', marginBottom: 8 }}>Microsoft Entra<br />Suite (P2)</div>
              <div style={{ fontSize: 28, fontWeight: 900, color: '#fff' }}>24</div>
              <div style={{ fontSize: 11, color: '#c4b8ff' }}>giấy phép đã cấp phát</div>
            </div>
          </div>

          <div className="card" style={{ background: 'var(--surface-2)' }}>
            <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-3)', marginBottom: 10 }}>Quy trình tạo custom domain</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {[
                'Vào Microsoft Entra ID → Custom domain names → Add domain',
                'Nhập nhontrachcfs.edu.vn → Nhận TXT record',
                'Thêm TXT record vào DNS provider và verify',
                'Sau khi verify → Make primary domain',
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 12.5, color: 'var(--text-2)' }}>
                  <div style={{ background: 'var(--teal-dim)', color: '#80e8ff', borderRadius: '50%', width: 18, height: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 800, flexShrink: 0, marginTop: 1 }}>{i + 1}</div>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
};

export default Slide12UMTERS;
