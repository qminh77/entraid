import React from 'react';
import type { SlideProps } from '../types';
import SlideLayout from '../components/SlideLayout';
import { ArrowRight } from 'lucide-react';

const Slide15AuthFlow: React.FC<SlideProps> = (props) => {
  const steps = [
    { num: 1, title: 'Khởi tạo yêu cầu truy cập', desc: 'Người dùng cố gắng đăng nhập vào Azure Portal, Teams, SharePoint hoặc bất kỳ ứng dụng nào.', color: 'var(--ch1)' },
    { num: 2, title: 'Xác thực ban đầu', desc: 'Chuyển hướng đến Entra ID — nhập username + password. Nếu MFA bắt buộc: Microsoft Authenticator, SMS hoặc Phone.', color: 'var(--azure)' },
    { num: 3, title: 'Conditional Access Engine đánh giá', desc: 'Đồng thời kiểm tra: vai trò & nhóm, vị trí địa lý, trạng thái thiết bị (compliant?), mức rủi ro, ứng dụng được truy cập.', color: 'var(--ch2)' },
    { num: 4, title: 'Cấp Access Token + Refresh Token', desc: 'Nếu tất cả điều kiện đáp ứng, Entra ID cấp token. Token dùng để truy cập tài nguyên qua RBAC.', color: 'var(--ch4)' },
    { num: 5, title: 'Continuous Access Evaluation (CAE)', desc: 'Session được giám sát liên tục. Nếu phát hiện bất thường (user bị disable, thiết bị mất compliant...) → thu hồi session ngay.', color: 'var(--orange)' },
  ];

  const flowItems = ['User Request', 'Entra ID Auth', 'CA Engine', 'Token Issued', 'Resource Access', 'CAE Monitor'];

  return (
    <SlideLayout {...props} chapter="ch3" chapterLabel="Chương 3 · Thiết kế hệ thống">
      <h2 className="slide-title">Luồng xác thực & Ủy quyền</h2>
      <p className="slide-subtitle">Quy trình chặt chẽ đảm bảo mọi truy cập đều được kiểm tra trước khi cấp phép</p>

      {/* Flow diagram */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '14px 20px', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 4, flexWrap: 'wrap', justifyContent: 'center' }}>
        {flowItems.map((item, i) => (
          <React.Fragment key={item}>
            <div style={{ background: i === 2 ? 'var(--purple-dim)' : 'var(--surface-2)', border: `1px solid ${i === 2 ? 'var(--purple)' : 'var(--border-2)'}`, borderRadius: 8, padding: '8px 16px', fontSize: 12, fontWeight: 700, color: i === 2 ? '#c4b8ff' : 'var(--text-2)', whiteSpace: 'nowrap' }}>
              {item}
            </div>
            {i < flowItems.length - 1 && <ArrowRight size={14} color="var(--azure)" />}
          </React.Fragment>
        ))}
      </div>

      <div className="grid-2" style={{ flex: 1, gap: 16 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {steps.slice(0, 3).map((step) => (
            <div key={step.num} style={{ display: 'flex', gap: 14, background: 'var(--surface)', border: '1px solid var(--border)', borderLeft: `4px solid ${step.color}`, borderRadius: 10, padding: '12px 14px' }}>
              <div style={{ width: 28, height: 28, borderRadius: '50%', background: step.color, color: '#fff', fontSize: 13, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{step.num}</div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)', marginBottom: 4 }}>{step.title}</div>
                <div style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.6 }}>{step.desc}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {steps.slice(3).map((step) => (
            <div key={step.num} style={{ display: 'flex', gap: 14, background: 'var(--surface)', border: '1px solid var(--border)', borderLeft: `4px solid ${step.color}`, borderRadius: 10, padding: '12px 14px' }}>
              <div style={{ width: 28, height: 28, borderRadius: '50%', background: step.color, color: '#fff', fontSize: 13, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{step.num}</div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)', marginBottom: 4 }}>{step.title}</div>
                <div style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.6 }}>{step.desc}</div>
              </div>
            </div>
          ))}
          <div className="highlight">
            <strong>Kết quả:</strong> Hệ thống không chỉ đảm bảo an toàn tối đa mà còn duy trì trải nghiệm người dùng mượt mà, phù hợp nguyên tắc Zero Trust.
          </div>
        </div>
      </div>
    </SlideLayout>
  );
};

export default Slide15AuthFlow;
