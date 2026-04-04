import React from 'react';
import type { SlideProps } from '../types';
import SlideLayout from '../components/SlideLayout';
import { Eye, MinusCircle, AlertOctagon } from 'lucide-react';

const Slide08ZeroTrust: React.FC<SlideProps> = (props) => {
  const principles = [
    {
      icon: <Eye size={22} />,
      num: '01',
      title: 'Verify Explicitly',
      subtitle: 'Xác minh rõ ràng mọi thứ',
      desc: 'Mọi yêu cầu truy cập phải được kiểm tra dựa trên nhiều tín hiệu: danh tính, thiết bị, vị trí địa lý, mức độ rủi ro đăng nhập, ứng dụng được truy cập và thời gian.',
      apply: 'Áp dụng: Bắt buộc MFA cho tất cả vai trò quản trị. CA Policies kiểm tra liên tục mọi phiên đăng nhập.',
      color: 'var(--ch1)',
    },
    {
      icon: <MinusCircle size={22} />,
      num: '02',
      title: 'Use Least Privilege Access',
      subtitle: 'Cấp quyền tối thiểu cần thiết',
      desc: 'Thay vì cấp quyền rộng rãi, mỗi user và nhóm chỉ được cấp đúng quyền cần thiết. HR chỉ có quyền đọc HR-Data, Developer có Contributor trong Dev-Group.',
      apply: 'Áp dụng: RBAC gán theo scope Resource Group. Không user thường nào có Owner ở Subscription.',
      color: 'var(--ch2)',
    },
    {
      icon: <AlertOctagon size={22} />,
      num: '03',
      title: 'Assume Breach',
      subtitle: 'Giả định hệ thống đã bị xâm nhập',
      desc: 'Luôn chuẩn bị cho tình huống xấu nhất. Bật logging chi tiết, theo dõi sign-in logs, audit logs. Chặn hoàn toàn legacy authentication.',
      apply: 'Áp dụng: Sign-in logs + Audit logs theo dõi liên tục. Block legacy auth để ngăn khai thác.',
      color: 'var(--ch4)',
    },
  ];

  return (
    <SlideLayout {...props} chapter="ch2" chapterLabel="Chương 2 · Cơ sở lý thuyết">
      <h2 className="slide-title">Mô hình Zero Trust</h2>
      <p className="slide-subtitle">Ba nguyên tắc cốt lõi — không tin tưởng bất kỳ truy cập nào nếu chưa được xác minh đầy đủ</p>

      <div style={{ display: 'flex', gap: 16, flex: 1 }}>
        {principles.map((p) => (
          <div key={p.num} style={{
            flex: 1,
            background: 'var(--surface)',
            border: `1px solid var(--border)`,
            borderTop: `4px solid ${p.color}`,
            borderRadius: 10,
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 44, height: 44, borderRadius: 8, background: p.color + '22', border: `1px solid ${p.color}44`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: p.color }}>
                {p.icon}
              </div>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, fontWeight: 800, color: p.color }}>
                NGUYÊN TẮC {p.num}
              </div>
            </div>

            <div>
              <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--text)', marginBottom: 4 }}>{p.title}</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: p.color }}>{p.subtitle}</div>
            </div>

            <div style={{ fontSize: 13.5, color: 'var(--text-2)', lineHeight: 1.7, flex: 1 }}>
              {p.desc}
            </div>

            <div style={{ background: p.color + '15', border: `1px solid ${p.color}33`, borderRadius: 6, padding: '10px 12px', fontSize: 12.5, color: 'var(--text-2)', lineHeight: 1.6 }}>
              <strong style={{ color: p.color }}>Thực tế: </strong>{p.apply.replace('Áp dụng: ', '')}
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 16, background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 8, padding: '14px 18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.07em' }}>Zero Trust =</div>
          {['Trust No One', 'Verify Everything', 'Secure Everywhere'].map((item, i) => (
            <React.Fragment key={item}>
              <div style={{ background: 'var(--azure-dim)', borderRadius: 6, padding: '6px 14px', fontSize: 13, fontWeight: 700, color: '#90caff' }}>{item}</div>
              {i < 2 && <div style={{ color: 'var(--text-3)', fontWeight: 700 }}>+</div>}
            </React.Fragment>
          ))}
        </div>
      </div>
    </SlideLayout>
  );
};

export default Slide08ZeroTrust;
