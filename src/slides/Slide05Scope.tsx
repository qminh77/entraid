import React from 'react';
import type { SlideProps } from '../types';
import SlideLayout from '../components/SlideLayout';
import { FlaskConical, Briefcase, BookOpen, Code } from 'lucide-react';

const Slide05Scope: React.FC<SlideProps> = (props) => {
  const tasks = [
    { step: '1', title: 'Nghiên cứu lý thuyết', desc: 'Tìm hiểu các khái niệm IAM, Zero Trust và chức năng Microsoft Entra ID — xây dựng nền tảng kiến thức trước khi triển khai.' },
    { step: '2', title: 'Thiết kế hệ thống IAM', desc: 'Xác định users, groups và roles cho doanh nghiệp giả lập UMTERS — thiết kế Conditional Access và RBAC.' },
    { step: '3', title: 'Triển khai thực tế trên Azure', desc: 'Tạo tài khoản người dùng, tổ chức nhóm, gán quyền và cấu hình các chính sách bảo mật MFA, Conditional Access.' },
    { step: '4', title: 'Kiểm thử kịch bản', desc: 'Xây dựng và thực hiện các kịch bản kiểm thử mô phỏng tình huống truy cập đa dạng, kiểm tra đúng thiết kế.' },
  ];

  return (
    <SlideLayout {...props} chapter="ch1" chapterLabel="Chương 1 · Giới thiệu">
      <h2 className="slide-title">Phạm vi nghiên cứu & Ý nghĩa</h2>
      <p className="slide-subtitle">Nhiệm vụ thực hiện, phạm vi ứng dụng và giá trị đồ án</p>

      <div className="grid-2" style={{ flex: 1, gap: 20 }}>
        {/* Tasks */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 2 }}>Nhiệm vụ chính</div>
          <div className="steps">
            {tasks.map((t) => (
              <div key={t.step} className="step">
                <div className="step-num">{t.step}</div>
                <div className="step-content">
                  <div className="step-title">{t.title}</div>
                  <div className="step-desc">{t.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="card" style={{ marginTop: 4, background: 'var(--surface-2)' }}>
            <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-3)', marginBottom: 10 }}>Phạm vi nghiên cứu</div>
            <ul className="bullet-list">
              {[
                'Sử dụng Microsoft Entra ID trong môi trường cloud-only',
                'Triển khai thông qua Azure Portal (GUI)',
                'Focus: Quản lý user, phân quyền và CA policies',
                'Không kết nối hybrid với AD on-premise',
              ].map((item) => (
                <li key={item}><span className="bullet-dot" /><span>{item}</span></li>
              ))}
            </ul>
          </div>
        </div>

        {/* Significance */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 2 }}>Ý nghĩa đồ án</div>

          <div className="card bordered-left" style={{ borderLeftColor: 'var(--ch2)' }}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
              <div className="icon-box purple"><FlaskConical size={18} color="#c4b8ff" /></div>
              <div>
                <div className="card-title" style={{ color: '#b09fff' }}>Ý nghĩa khoa học</div>
                <div className="card-body">
                  Hiểu sâu cách hoạt động của hệ thống IAM trong đám mây. Tiếp cận thực tiễn các khái niệm xác thực, phân quyền, RBAC và Zero Trust.
                </div>
              </div>
            </div>
          </div>

          <div className="card bordered-left" style={{ borderLeftColor: 'var(--ch4)' }}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
              <div className="icon-box green"><Briefcase size={18} color="#6edeb4" /></div>
              <div>
                <div className="card-title" style={{ color: 'var(--green)' }}>Ý nghĩa thực tiễn</div>
                <div className="card-body">
                  Hệ thống IAM hoàn toàn có thể áp dụng cho doanh nghiệp nhỏ và SME giúp quản lý người dùng hiệu quả, hạn chế rủi ro bảo mật.
                </div>
              </div>
            </div>
          </div>

          <div className="card bordered-left" style={{ borderLeftColor: 'var(--teal)' }}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
              <div className="icon-box teal"><Code size={18} color="#80e8ff" /></div>
              <div>
                <div className="card-title" style={{ color: 'var(--teal)' }}>Phát triển kỹ năng</div>
                <div className="card-body">
                  Nâng cao kỹ năng làm việc với Microsoft Azure. Làm quen quy trình triển khai bảo mật thực tế trong Cloud, System và Security.
                </div>
              </div>
            </div>
          </div>

          <div style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 8, padding: '14px 16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <BookOpen size={14} color="var(--azure-bright)" />
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--azure-bright)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Nguồn tài liệu</div>
            </div>
            <ul className="bullet-list">
              <li><span className="bullet-dot" /><span>Microsoft Learn & Microsoft Docs</span></li>
              <li><span className="bullet-dot" /><span>Tài liệu kỹ thuật Azure Security</span></li>
              <li><span className="bullet-dot" /><span>Thực hành trực tiếp trên Azure Portal</span></li>
            </ul>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
};

export default Slide05Scope;
