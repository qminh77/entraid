import React from 'react';
import type { SlideProps } from '../types';
import SlideLayout from '../components/SlideLayout';
import { ShieldAlert, UserX, Users, AlertTriangle } from 'lucide-react';

const Slide17CAPolicies: React.FC<SlideProps> = (props) => {
  const policies = [
    {
      id: 'CA01',
      name: 'Require MFA for administrative roles',
      icon: <ShieldAlert size={18} />,
      color: 'var(--ch1)',
      target: 'IT-Group (Global Admin, User Admin, etc.)',
      action: 'All cloud apps',
      grant: 'Require multifactor authentication',
      desc: 'Bảo vệ các tài khoản có quyền hạn cao nhất. Ngăn chặn phishing và credential stuffing nhắm vào admin.'
    },
    {
      id: 'CA02',
      name: 'Block Guests from Azure Management',
      icon: <UserX size={18} />,
      color: 'var(--red)',
      target: 'Ex-Guest group (Guests)',
      action: 'Microsoft Azure Management',
      grant: 'Block access',
      desc: 'Ngăn Guest truy cập Azure Portal. Guest chỉ dùng được M365 cơ bản (Teams, SharePoint). Giảm rủi ro lộ kiến trúc.'
    },
    {
      id: 'CA03',
      name: 'Require MFA for all users',
      icon: <Users size={18} />,
      color: 'var(--ch2)',
      target: 'All users',
      action: 'All cloud apps',
      grant: 'Require multifactor authentication',
      desc: 'Buộc mọi người xác thực bằng ít nhất hai yếu tố. Nâng cao bảo mật tổng thể theo nguyên tắc Verify explicitly.'
    },
    {
      id: 'CA04',
      name: 'User risk policy (P2 feature)',
      icon: <AlertTriangle size={18} />,
      color: 'var(--orange)',
      target: 'All users',
      condition: 'User risk: High',
      grant: 'Require password change / Block',
      desc: 'Tự động phản ứng với rủi ro đăng nhập (vị trí lạ, thiết bị mới, hành vi bất thường). Thể hiện nguyên tắc Assume breach.'
    }
  ];

  return (
    <SlideLayout {...props} chapter="ch3" chapterLabel="Chương 3 · Thiết kế hệ thống">
      <h2 className="slide-title">Thiết kế Conditional Access Policies</h2>
      <p className="slide-subtitle">Bốn chính sách nền tảng bảo vệ doanh nghiệp — triển khai ở chế độ <strong style={{color: 'var(--text)'}}>Report-only</strong> trước khi On</p>

      <div className="grid-2" style={{ flex: 1, gap: 16 }}>
        {policies.map((pol) => (
          <div key={pol.id} className="policy-card" style={{ borderLeft: `3px solid ${pol.color}` }}>
            <div className="policy-header">
              <div style={{ color: pol.color }}>{pol.icon}</div>
              <div style={{ color: 'var(--text)' }}>{pol.id}: {pol.name}</div>
            </div>
            <div className="policy-body">
              <div className="policy-row">
                <span className="policy-label">Target:</span>
                <span className="policy-value">{pol.target}</span>
              </div>
              {pol.condition && (
                <div className="policy-row">
                  <span className="policy-label" style={{ color: 'var(--orange)' }}>Condition:</span>
                  <span className="policy-value" style={{ color: 'var(--orange)' }}>{pol.condition}</span>
                </div>
              )}
              {pol.action && (
                <div className="policy-row">
                  <span className="policy-label">App:</span>
                  <span className="policy-value">{pol.action}</span>
                </div>
              )}
              <div className="policy-row">
                <span className="policy-label">Grant:</span>
                <span className="policy-value" style={{ fontWeight: 600, color: pol.grant.includes('Block') ? 'var(--red)' : 'var(--ch4)' }}>{pol.grant}</span>
              </div>
              <div style={{ marginTop: 6, fontSize: 12, color: 'var(--text-3)', lineHeight: 1.5, borderTop: '1px solid var(--border)', paddingTop: 8 }}>
                {pol.desc}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="highlight purple" style={{ marginTop: 16 }}>
        <strong>Best Practice:</strong> Sử dụng chế độ <strong style={{ color: '#fff' }}>Report-only</strong> kết hợp Insights & reporting trong 3 ngày đầu để đánh giá tác động thực tế (không chặn sai người dùng), sau đó mới chuyển sang <strong>On</strong>.
      </div>
    </SlideLayout>
  );
};

export default Slide17CAPolicies;
