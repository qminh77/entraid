import React from 'react';
import type { SlideProps } from '../types';
import SlideLayout from '../components/SlideLayout';
import { Target, CheckSquare } from 'lucide-react';

const Slide04Goals: React.FC<SlideProps> = (props) => {
  const objectives = [
    {
      num: '01',
      title: 'Xây dựng hệ thống IAM hoàn chỉnh',
      desc: 'Triển khai trên Microsoft Entra ID phù hợp với mô hình doanh nghiệp giả lập UMTERS với người dùng, nhóm và vai trò rõ ràng.',
      color: 'var(--ch1)',
    },
    {
      num: '02',
      title: 'Áp dụng nguyên tắc Zero Trust',
      desc: 'Không có bất kỳ quyền truy cập nào được cấp mặc định — mọi truy cập đều phải được kiểm soát và xác minh liên tục.',
      color: 'var(--purple)',
    },
    {
      num: '03',
      title: 'Triển khai MFA & Conditional Access',
      desc: 'Xác thực đa yếu tố và chính sách truy cập có điều kiện dựa trên vị trí, thiết bị, vai trò và mức độ rủi ro.',
      color: 'var(--teal)',
    },
    {
      num: '04',
      title: 'Phân quyền theo RBAC',
      desc: 'Mỗi user và nhóm chỉ được cấp đúng quyền cần thiết — IT Admin, HR Staff, Developer, External Guest đều có scope riêng biệt.',
      color: 'var(--ch4)',
    },
    {
      num: '05',
      title: 'Mô phỏng kịch bản thực tế',
      desc: 'Kiểm thử các tình huống truy cập đa dạng để đảm bảo hệ thống phân quyền đúng và hoạt động như thiết kế.',
      color: 'var(--orange)',
    },
  ];

  const achievements = [
    'Hiểu rõ cách tổ chức và quản lý người dùng trong hệ thống thực tế',
    'Tích lũy kinh nghiệm triển khai và quản lý IAM trên Azure Cloud',
    'Nắm vững cơ chế Conditional Access với các tín hiệu đánh giá đa chiều',
    'Làm quen quy trình triển khai bảo mật doanh nghiệp từ đầu đến cuối',
  ];

  return (
    <SlideLayout {...props} chapter="ch1" chapterLabel="Chương 1 · Giới thiệu">
      <h2 className="slide-title">Mục tiêu đồ án</h2>
      <p className="slide-subtitle">Xây dựng hệ thống IAM hoàn chỉnh áp dụng mô hình Zero Trust trên Microsoft Entra ID</p>

      <div className="grid-2" style={{ flex: 1, gap: 20 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {objectives.map((obj) => (
            <div key={obj.num} style={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderLeft: `4px solid ${obj.color}`,
              borderRadius: 10,
              padding: '14px 16px',
              display: 'flex',
              gap: 14,
              alignItems: 'flex-start',
            }}>
              <div style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 11,
                fontWeight: 800,
                color: obj.color,
                background: obj.color + '22',
                borderRadius: 4,
                padding: '3px 8px',
                flexShrink: 0,
                marginTop: 2,
              }}>
                {obj.num}
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)', marginBottom: 4 }}>{obj.title}</div>
                <div style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.6 }}>{obj.desc}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ background: 'var(--azure)', borderRadius: 10, padding: '22px 24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <Target size={20} color="#fff" />
              <div style={{ fontSize: 13, fontWeight: 800, color: '#fff', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Mục đích chính</div>
            </div>
            <div style={{ fontSize: 15, color: '#fff', lineHeight: 1.7, fontWeight: 500 }}>
              Xây dựng & triển khai một hệ thống IAM hoàn chỉnh trên Microsoft Entra ID,
              phù hợp với mô hình doanh nghiệp UMTERS — đảm bảo Zero Trust end-to-end.
            </div>
          </div>

          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
              <CheckSquare size={16} color="var(--green)" />
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Kết quả mong đợi</div>
            </div>
            <ul className="bullet-list">
              {achievements.map((a) => (
                <li key={a}>
                  <span className="bullet-dot green" />
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card" style={{ background: 'var(--surface-2)', borderColor: 'var(--purple)' }}>
            <div style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.7 }}>
              <span style={{ color: '#b09fff', fontWeight: 700 }}>License sử dụng: </span>
              Microsoft Entra ID P2 + Microsoft 365 Business Standard để khai thác đầy đủ tính năng nâng cao như PIM, User Risk Policy và Identity Protection.
            </div>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
};

export default Slide04Goals;
