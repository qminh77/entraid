import React from 'react';
import type { SlideProps } from '../types';
import SlideLayout from '../components/SlideLayout';
import { ArrowRight } from 'lucide-react';

const Slide14Architecture: React.FC<SlideProps> = (props) => {
  return (
    <SlideLayout {...props} chapter="ch3" chapterLabel="Chương 3 · Thiết kế hệ thống">
      <h2 className="slide-title">Kiến trúc tổng thể hệ thống IAM</h2>
      <p className="slide-subtitle">Entra ID là Identity Hub trung tâm — mọi truy cập đều phải qua Conditional Access Engine</p>

      <div style={{ flex: 1, display: 'flex', gap: 20 }}>
        {/* Architecture diagram (text-based) */}
        <div style={{ flex: 2, display: 'flex', flexDirection: 'column', gap: 12 }}>
          {/* Users layer */}
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '14px 16px' }}>
            <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-3)', marginBottom: 10 }}>Layer 1 — Người dùng & Thiết bị</div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {[
                { label: 'Internal Users', subtitle: 'IT, HR, Dev', color: 'var(--ch1)' },
                { label: 'External Guests', subtitle: 'B2B Partners', color: 'var(--text-3)' },
                { label: 'Corp Laptop', subtitle: 'Managed Device', color: 'var(--ch2)' },
                { label: 'Personal Device', subtitle: 'BYOD/Mobile', color: 'var(--orange)' },
              ].map((item) => (
                <div key={item.label} style={{ background: item.color + '18', border: `1px solid ${item.color}33`, borderRadius: 8, padding: '8px 14px', textAlign: 'center', minWidth: 120 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: item.color }}>{item.label}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-3)' }}>{item.subtitle}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Arrow */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
              <div style={{ width: 2, height: 20, background: 'var(--border-2)' }} />
              <ArrowRight size={16} color="var(--azure)" style={{ transform: 'rotate(90deg)' }} />
              <div style={{ fontSize: 11, color: 'var(--text-3)' }}>Mọi truy cập đều qua đây</div>
            </div>
          </div>

          {/* Entra ID - Core */}
          <div style={{ background: 'var(--azure)', borderRadius: 10, padding: '16px 20px', textAlign: 'center' }}>
            <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#90caff', marginBottom: 4 }}>IDENTITY HUB</div>
            <div style={{ fontSize: 20, fontWeight: 900, color: '#fff' }}>Microsoft Entra ID</div>
            <div style={{ fontSize: 12, color: '#c8e6ff', marginTop: 4 }}>Authentication · Token Issuance · Policy Evaluation</div>
          </div>

          {/* Arrow */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
              <div style={{ width: 2, height: 20, background: 'var(--border-2)' }} />
              <ArrowRight size={16} color="var(--purple)" style={{ transform: 'rotate(90deg)' }} />
            </div>
          </div>

          {/* CA Engine */}
          <div style={{ background: 'var(--purple-dim)', border: '2px solid var(--purple)', borderRadius: 10, padding: '14px 18px', textAlign: 'center' }}>
            <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#c4b8ff', marginBottom: 4 }}>ZERO TRUST ENGINE</div>
            <div style={{ fontSize: 18, fontWeight: 900, color: '#fff' }}>Conditional Access Engine</div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 8, flexWrap: 'wrap' }}>
              {['Eval User Risk', 'Check Device', 'Verify Location', 'Assess App', 'Apply Policy'].map((s) => (
                <div key={s} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 4, padding: '3px 8px', fontSize: 11, color: '#c4b8ff', fontWeight: 600 }}>{s}</div>
              ))}
            </div>
          </div>

          {/* Arrow */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
              <div style={{ width: 2, height: 20, background: 'var(--border-2)' }} />
              <ArrowRight size={16} color="var(--ch4)" style={{ transform: 'rotate(90deg)' }} />
            </div>
          </div>

          {/* Resources */}
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '14px 16px' }}>
            <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-3)', marginBottom: 10 }}>Layer 3 — Tài nguyên được bảo vệ</div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {[
                { label: 'Microsoft 365', items: 'Teams, SharePoint, Exchange', color: 'var(--ch1)' },
                { label: 'Azure Resources', items: 'VM, Storage, App Service', color: 'var(--ch2)' },
                { label: '3rd Party Apps', items: 'Enterprise Applications', color: 'var(--teal)', tc: '#000' },
              ].map((r) => (
                <div key={r.label} style={{ flex: 1, background: r.color + '18', border: `1px solid ${r.color}33`, borderRadius: 8, padding: '10px 14px' }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: r.color }}>{r.label}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 4 }}>{r.items}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Key points */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-3)' }}>Nguyên tắc kiến trúc</div>

          {[
            { title: 'Không có "Trusted Zone"', desc: 'Mọi truy cập, dù từ nội bộ hay bên ngoài, đều phải đi qua Entra ID và CA Engine.', color: 'var(--red)' },
            { title: 'Identity là perimeter mới', desc: 'Entra ID đóng vai trò ranh giới bảo mật thay vì firewall hay VPN truyền thống.', color: 'var(--azure)' },
            { title: 'RBAC kết hợp Groups', desc: 'Tài nguyên Azure được bảo vệ tầng 2 bằng RBAC gán theo Security Groups.', color: 'var(--purple)' },
            { title: 'Continuous Evaluation', desc: 'CAE thu hồi session ngay khi phát hiện dấu hiệu bất thường trong phiên đăng nhập.', color: 'var(--ch4)' },
          ].map((item) => (
            <div key={item.title} className="card" style={{ borderLeft: `4px solid ${item.color}` }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: item.color, marginBottom: 5 }}>{item.title}</div>
              <div style={{ fontSize: 12.5, color: 'var(--text-2)', lineHeight: 1.6 }}>{item.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </SlideLayout>
  );
};

export default Slide14Architecture;
