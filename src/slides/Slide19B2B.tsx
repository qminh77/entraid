import React from 'react';
import type { SlideProps } from '../types';
import SlideLayout from '../components/SlideLayout';
import { Globe, Shield, RefreshCw } from 'lucide-react';

const Slide19B2B: React.FC<SlideProps> = (props) => {
  return (
    <SlideLayout {...props} chapter="ch3" chapterLabel="Chương 3 · Thiết kế hệ thống">
      <h2 className="slide-title">External Identities (B2B Guest)</h2>
      <p className="slide-subtitle">Quản lý đối tác và khách mời bên ngoài an toàn thông qua B2B Collaboration</p>

      <div className="grid-2" style={{ flex: 1, gap: 24 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card bordered-left" style={{ borderLeftColor: 'var(--teal)', padding: '20px' }}>
            <div style={{ display: 'flex', gap: 14 }}>
              <div className="icon-box teal"><Globe size={20} color="#80e8ff" /></div>
              <div>
                <div style={{ fontSize: 15, fontWeight: 800, color: 'var(--text)', marginBottom: 8 }}>B2B Collaboration</div>
                <div style={{ fontSize: 13.5, color: 'var(--text-2)', lineHeight: 1.6 }}>
                  Mời đối tác, freelancer vào tenant qua email. Họ đăng nhập bằng thông tin xác thực gốc của họ (VD: Gmail, Outlook hoặc tenant khác).
                </div>
              </div>
            </div>
          </div>

          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '20px' }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)', marginBottom: 12 }}>Kiểm soát quyền Guest</div>
            <ul className="bullet-list" style={{ gap: 12 }}>
              <li style={{ fontSize: 13.5 }}>
                <span className="bullet-dot purple" />
                <span><strong style={{ color: 'var(--purple)' }}>Policy CA02:</strong> Chặn hoàn toàn truy cập Azure Portal và dịch vụ quản trị Azure.</span>
              </li>
              <li style={{ fontSize: 13.5 }}>
                <span className="bullet-dot ch4" />
                <span><strong style={{ color: 'var(--ch4)' }}>Policy CA03:</strong> Bắt buộc thực hiện MFA khi đăng nhập, không ngoại lệ.</span>
              </li>
              <li style={{ fontSize: 13.5 }}>
                <span className="bullet-dot" />
                <span>Dịch vụ giới hạn: Tài liệu SharePoint chia sẻ, họp Teams.</span>
              </li>
            </ul>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ background: 'var(--surface-2)', borderRadius: 10, padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', border: '1px solid var(--border)' }}>
            <Shield size={40} color="var(--ch4)" style={{ marginBottom: 16 }} />
            <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--text)', marginBottom: 10 }}>Giảm thiểu tối đa rủi ro</div>
            <div style={{ fontSize: 14, color: 'var(--text-2)', lineHeight: 1.6 }}>
              Hợp tác linh hoạt với bên ngoài mà vẫn đảm bảo an toàn thông tin nội bộ. Không sợ Guest can thiệp hạ tầng mây.
            </div>
          </div>

          <div className="highlight orange">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
              <RefreshCw size={16} color="var(--orange)" />
              <strong style={{ color: 'white' }}>Hướng phát triển tương lai</strong>
            </div>
            Cấu hình thêm <strong>Cross-tenant access settings</strong> để kiểm soát chi tiết mức độ tin cậy MFA từ tenant gốc của đối tác B2B.
          </div>
        </div>
      </div>
    </SlideLayout>
  );
};

export default Slide19B2B;
