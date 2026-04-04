import React from 'react';
import type { SlideProps } from '../types';
import SlideLayout from '../components/SlideLayout';
import { Award, ArrowUpRight, GraduationCap } from 'lucide-react';

const Slide27Conclusion: React.FC<SlideProps> = (props) => {
  return (
    <SlideLayout {...props} chapter="end" chapterLabel="Chương 6 · Kết luận">
      <h2 className="slide-title">Kết luận & Hướng phát triển</h2>
      <p className="slide-subtitle">Tổng kết giá trị đồ án và những cải tiến tiềm năng trong tương lai</p>

      <div className="grid-2" style={{ flex: 1, gap: 20 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card bordered-left" style={{ borderLeftColor: 'var(--green)', height: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--green-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Award size={18} color="#6edeb4" />
              </div>
              <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--text)' }}>Kết quả đạt được</div>
            </div>

            <ul className="bullet-list" style={{ gap: 12 }}>
              <li>
                <span className="bullet-dot green" />
                <span>Triển khai thành công hệ thống IAM chuẩn <strong>Zero Trust</strong> cho doanh nghiệp SME.</span>
              </li>
              <li>
                <span className="bullet-dot green" />
                <span>Hoàn thành 100% kịch bản bảo mật: chặn unauthorized access, phân quyền RBAC chính xác.</span>
              </li>
               <li>
                <span className="bullet-dot green" />
                <span>Nắm vững kinh nghiệm thực tế về cấu hình Conditional Access, Enterprise SSO và MFA.</span>
              </li>
            </ul>

            <div style={{ background: 'var(--surface-2)', padding: '12px', borderRadius: 8, marginTop: 'auto', border: '1px solid var(--border)', display: 'flex', gap: 10 }}>
              <GraduationCap size={20} color="var(--azure-bright)" style={{ flexShrink: 0 }} />
              <div style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.5 }}>
                Đồ án tạo nền tảng vững chắc để nhóm tiến tới các chứng chỉ như <strong>SC-300 (Identity and Access Administrator)</strong>.
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card" style={{ borderTop: '4px solid var(--orange)', height: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: '#7a3000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <ArrowUpRight size={18} color="#ffc080" />
              </div>
              <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--text)' }}>Hướng phát triển</div>
            </div>

            <div className="steps">
              {[
                { s: '1', t: 'Identity Governance (P2)', d: 'Triển khai Access Reviews định kỳ để tự động thu hồi quyền của user/guest nếu không sử dụng.' },
                { s: '2', t: 'Passwordless', d: 'Thay thế hoàn toàn mật khẩu bằng FIDO2 keys hoặc Windows Hello for Business.' },
                { s: '3', t: 'Microsoft Defender integration', d: 'Kết nối Entra ID với Defender for Cloud Apps để kiểm soát session chi tiết cấp độ file.' },
                { s: '4', t: 'B2B Cross-tenant', d: 'Thiết lập inbound/outbound trust settings cho đối tác B2B.' },
              ].map(item => (
                <div key={item.s} className="step" style={{ alignItems: 'flex-start' }}>
                  <div className="step-num" style={{ background: 'var(--orange)', width: 22, height: 22, fontSize: 11 }}>{item.s}</div>
                  <div className="step-content" style={{ paddingTop: 0 }}>
                    <div className="step-title" style={{ fontSize: 13.5, color: 'var(--text)', marginBottom: 2 }}>{item.t}</div>
                    <div className="step-desc" style={{ fontSize: 12 }}>{item.d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
};

export default Slide27Conclusion;
