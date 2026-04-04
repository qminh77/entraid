import React from 'react';
import type { SlideProps } from '../types';
import SlideLayout from '../components/SlideLayout';
import { Play, CheckCircle } from 'lucide-react';

const Slide20Ch4Intro: React.FC<SlideProps> = (props) => {
  const steps = [
    'Tạo tenant & Thêm custom domain',
    'Cấu hình Break-glass accounts',
    'Tạo Users & Groups đồng loạt',
    'Bật Multi-Factor Authentication (MFA)',
    'Triển khai 4 policies Conditional Access',
    'Phân quyền RBAC cho Resource Groups',
  ];

  return (
    <SlideLayout {...props} chapter="ch4" chapterLabel="Chương 4 · Triển khai thực tế">
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', paddingBottom: 40, textAlign: 'center' }}>
        <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--ch4)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24, boxShadow: '0 0 40px rgba(33, 166, 101, 0.3)' }}>
          <Play size={36} color="#fff" style={{ marginLeft: 6 }} />
        </div>
        
        <h2 style={{ fontSize: 48, fontWeight: 900, color: 'var(--text)', marginBottom: 16 }}>Triển khai thực tế</h2>
        <p style={{ fontSize: 18, color: 'var(--text-2)', maxWidth: 600, lineHeight: 1.6, marginBottom: 40 }}>
          Trên môi trường Azure Portal với tenant UMTERS. Áp dụng chuẩn nguyên tắc Zero Trust đã thiết kế.
        </p>

        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '24px 32px', textAlign: 'left', minWidth: 500 }}>
          <div style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-3)', marginBottom: 16 }}>Các bước thực hiện</div>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: 12, listStyle: 'none' }}>
            {steps.map((step, i) => (
              <li key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 15, color: 'var(--text)' }}>
                <CheckCircle size={18} color="var(--ch4)" />
                {step}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SlideLayout>
  );
};

export default Slide20Ch4Intro;
