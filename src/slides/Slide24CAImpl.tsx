import React from 'react';
import type { SlideProps } from '../types';
import SlideLayout from '../components/SlideLayout';
import { GitPullRequest, Activity, ToggleRight } from 'lucide-react';

const Slide24CAImpl: React.FC<SlideProps> = (props) => {
  return (
    <SlideLayout {...props} chapter="ch4" chapterLabel="Chương 4 · Triển khai thực tế">
      <h2 className="slide-title">Triển khai Conditional Access Policies</h2>
      <p className="slide-subtitle">Quá trình tạo và kích hoạt 4 policies bảo mật cốt lõi (4.4)</p>

      <div className="grid-2" style={{ flex: 1, gap: 20 }}>
        {/* Creation process */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="card bordered-left" style={{ borderLeftColor: 'var(--purple)', height: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--purple)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <GitPullRequest size={18} color="#fff" />
              </div>
              <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--text)' }}>Các bước tạo policy</div>
            </div>

            <div style={{ fontSize: 13, color: 'var(--text-3)', marginBottom: 16 }}>
              Microsoft Entra ID → Protection → Conditional Access → New policy.
            </div>

            <div className="steps">
              {[
                { s: '1', t: 'Assignments', d: 'Chọn Users, Groups hoặc Workload identities chịu ảnh hưởng của policy.' },
                { s: '2', t: 'Target Resources', d: 'Chọn Cloud apps (VD: All cloud apps, Azure Mgmt) hoặc User actions.' },
                { s: '3', t: 'Conditions', d: 'Cấu hình Device platforms, Locations, Client apps, hoặc User Risk (P2).' },
                { s: '4', t: 'Grant / Session', d: 'Chọn Grant access (kèm Require MFA) hoặc Block access.' },
              ].map(item => (
                <div key={item.s} className="step">
                  <div className="step-num" style={{ background: 'var(--purple)', width: 24, height: 24, fontSize: 12 }}>{item.s}</div>
                  <div className="step-content">
                    <div className="step-title" style={{ fontSize: 13, color: 'var(--text)' }}>{item.t}</div>
                    <div className="step-desc" style={{ fontSize: 12 }}>{item.d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Report-only to On */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="card" style={{ borderTop: '4px solid var(--ch2)', height: '100%', padding: '20px' }}>
            <div style={{ fontSize: 15, fontWeight: 800, color: 'var(--text)', marginBottom: 16 }}>Từ Report-Only sang On</div>
            
            <div style={{ display: 'flex', alignItems: 'center', justifyItems: 'center', gap: 16, marginBottom: 20 }}>
              <div style={{ background: 'var(--surface-3)', border: '1px solid var(--border-2)', borderRadius: 8, padding: '12px', flex: 1, textAlign: 'center' }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-3)', marginBottom: 4 }}>Trạng thái ban đầu</div>
                <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--text-2)' }}>Report-only</div>
              </div>
              <Activity size={24} color="var(--azure-bright)" />
              <div style={{ background: 'var(--ch1)22', border: '1px solid var(--ch1)', borderRadius: 8, padding: '12px', flex: 1, textAlign: 'center' }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#90caff', marginBottom: 4 }}>Trạng thái chính thức</div>
                <div style={{ fontSize: 14, fontWeight: 800, color: '#fff' }}>ON</div>
              </div>
            </div>

            <ul className="bullet-list" style={{ gap: 12, marginBottom: 20 }}>
              <li>
                <span className="bullet-dot" />
                <span>
                 Mọi policy đều đựơc tạo ở mode <strong style={{ color: 'var(--text)' }}>Report-only</strong> để không ảnh hưởng user.
                </span>
              </li>
              <li>
                <span className="bullet-dot" />
                <span>
                  Kiểm tra <strong style={{ color: 'var(--text)' }}>Insights and reporting</strong> và <strong style={{ color: 'var(--text)' }}>Sign-in logs</strong> trong 3 ngày.
                </span>
              </li>
              <li>
                <span className="bullet-dot" />
                <span>
                 Đảm bảo policy hoạt động đúng, không chặn nhầm (false positives).
                </span>
              </li>
              <li>
                <span className="bullet-dot" />
                <span>
                  Chuyển trạng thái sang <strong style={{ color: 'var(--text)' }}>On</strong>.
                </span>
              </li>
            </ul>

            <div style={{ background: 'var(--surface-2)', padding: '12px', borderRadius: 8, border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 10, marginTop: 'auto' }}>
              <ToggleRight size={24} color="var(--green)" />
              <div style={{ fontSize: 13, color: 'var(--text)' }}>
                Xác nhận policy đang active thành công qua Sign-in logs báo "Success" với policy name.
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
};

export default Slide24CAImpl;
