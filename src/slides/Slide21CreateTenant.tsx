import React from 'react';
import type { SlideProps } from '../types';
import SlideLayout from '../components/SlideLayout';
import { Terminal } from 'lucide-react';

const Slide21CreateTenant: React.FC<SlideProps> = (props) => {
  return (
    <SlideLayout {...props} chapter="ch4" chapterLabel="Chương 4 · Triển khai thực tế">
      <h2 className="slide-title">Chuẩn bị môi trường & Break-glass</h2>
      <p className="slide-subtitle">Tạo tenant mới và thiết lập các tài khoản khẩn cấp (4.1.1 & 4.1.2)</p>

      <div className="grid-2" style={{ flex: 1, gap: 20 }}>
        {/* Environment setup */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="card bordered-left" style={{ borderLeftColor: 'var(--azure)' }}>
            <div className="card-title">1. Khởi tạo Tenant</div>
            <ul className="bullet-list" style={{ marginTop: 8 }}>
              <li><span className="bullet-dot" />Name: UMTERS</li>
              <li><span className="bullet-dot" />Initial domain: umters.onmicrosoft.com</li>
              <li><span className="bullet-dot" />Region: Southeast Asia (Singapore)</li>
            </ul>
          </div>

          <div className="card bordered-left" style={{ borderLeftColor: 'var(--teal)' }}>
            <div className="card-title">2. Cấu hình Custom Domain</div>
            <ul className="bullet-list" style={{ marginTop: 8 }}>
              <li><span className="bullet-dot teal" />Thêm <strong style={{ color: 'var(--text)' }}>nhontrachcfs.edu.vn</strong></li>
              <li><span className="bullet-dot teal" />Verify qua TXT record DNS</li>
              <li><span className="bullet-dot teal" />Set as Primary domain</li>
            </ul>
          </div>

          <div style={{ background: 'var(--surface-2)', borderRadius: 8, padding: '14px 16px', border: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <Terminal size={14} color="var(--text-3)" />
              <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-3)' }}>Khởi động License P2</div>
            </div>
            <div style={{ fontSize: 13, color: 'var(--text-2)' }}>
              Kích hoạt gói trial Entra ID P2 + Microsoft 365 Business Standard cho toàn bộ tenant để thực hành full tính năng.
            </div>
          </div>
        </div>

        {/* Break-glass setup */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="card" style={{ borderTop: '4px solid var(--red)' }}>
            <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--red)', marginBottom: 12 }}>3. Tạo Break-glass Accounts</div>
            <div style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.6, marginBottom: 12 }}>
              Tài khoản được dùng <strong style={{ color: 'var(--text)' }}>ngay từ đầu</strong> khi hệ thống gặp sự cố bị lock-out do MFA hoặc policy cấu hình sai.
            </div>

            <div style={{ background: '#110b10', border: '1px solid var(--red-dim)', borderRadius: 6, padding: '10px 12px', marginBottom: 12 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#ff9999', marginBottom: 4 }}>User 1:</div>
              <div style={{ fontSize: 13, color: 'var(--text-2)' }}>admin@umters.onmicrosoft.com</div>
              <div style={{ height: 1, background: 'var(--red)33', margin: '8px 0' }} />
              <div style={{ fontSize: 14, fontWeight: 700, color: '#ff9999', marginBottom: 4 }}>User 2:</div>
              <div style={{ fontSize: 13, color: 'var(--text-2)' }}>admin@nhontrachcfs.edu.vn</div>
            </div>

            <ul className="bullet-list" style={{ gap: 6 }}>
              <li>
                <span className="bullet-dot red" style={{ marginTop: 5 }} />
                <span><strong style={{ color: 'var(--text)' }}>Tạm thời disabled MFA:</strong> Chỉ áp dụng khi cần kích hoạt sử dụng để tránh lockout toàn cục.</span>
              </li>
              <li>
                <span className="bullet-dot red" style={{ marginTop: 5 }} />
                <span><strong style={{ color: 'var(--text)' }}>Bật PIM (Privileged Identity Management):</strong> Cấp quyền Global Admin theo nhu cầu (just-in-time) thay vì có sẵn liên tục.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
};

export default Slide21CreateTenant;
