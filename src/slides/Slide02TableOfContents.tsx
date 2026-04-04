import React from 'react';
import type { SlideProps } from '../types';
import SlideLayout from '../components/SlideLayout';
import { BookOpen, Database, Settings, Wrench, CheckCircle } from 'lucide-react';

const chapters = [
  {
    num: '01',
    title: 'Giới thiệu',
    desc: 'Lý do chọn đề tài, mục tiêu, phạm vi nghiên cứu và ý nghĩa khoa học & thực tiễn',
    color: 'var(--ch1)',
    icon: <BookOpen size={18} />,
  },
  {
    num: '02',
    title: 'Cơ sở lý thuyết',
    desc: 'Microsoft Entra ID, mô hình Zero Trust, Authentication, MFA, Conditional Access, RBAC',
    color: 'var(--ch2)',
    icon: <Database size={18} />,
  },
  {
    num: '03',
    title: 'Thiết kế hệ thống',
    desc: 'Doanh nghiệp giả lập UMTERS, kiến trúc tổng thể, Groups, Roles, CA Policies, RBAC',
    color: 'var(--teal)',
    icon: <Settings size={18} />,
  },
  {
    num: '04',
    title: 'Triển khai thực tế',
    desc: 'Cấu hình tenant, Users & Groups, MFA, Conditional Access, RBAC trên Azure Portal',
    color: 'var(--ch4)',
    icon: <Wrench size={18} />,
  },
  {
    num: '05',
    title: 'Kiểm thử & Đánh giá',
    desc: 'Kịch bản kiểm thử thực tế, phân tích kết quả, đánh giá hiệu quả hệ thống IAM',
    color: 'var(--orange)',
    icon: <CheckCircle size={18} />,
  },
  {
    num: '06',
    title: 'Kết luận',
    desc: 'Tổng hợp kết quả đạt được, bài học kinh nghiệm và đề xuất hướng phát triển',
    color: '#d13438',
    icon: <BookOpen size={18} />,
  },
];

const Slide02TableOfContents: React.FC<SlideProps> = (props) => {
  return (
    <SlideLayout {...props} chapter="toc" chapterLabel="Mục lục">
      <h2 className="slide-title">Nội dung trình bày</h2>
      <p className="slide-subtitle">Đồ án gồm 6 chương với cấu trúc từ lý thuyết đến triển khai thực tế trên Azure</p>

      <div className="grid-3" style={{ flex: 1 }}>
        {chapters.map((ch) => (
          <div key={ch.num} className="card" style={{ borderTop: `4px solid ${ch.color}`, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 36, height: 36, borderRadius: 8, background: ch.color + '22', border: `1px solid ${ch.color}44`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: ch.color }}>
                {ch.icon}
              </div>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, fontWeight: 700, color: ch.color, letterSpacing: '0.1em' }}>
                CHƯƠNG {ch.num}
              </div>
            </div>
            <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--text)' }}>{ch.title}</div>
            <div style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.65 }}>{ch.desc}</div>
          </div>
        ))}
      </div>
    </SlideLayout>
  );
};

export default Slide02TableOfContents;
