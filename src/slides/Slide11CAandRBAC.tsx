import React from 'react';
import type { SlideProps } from '../types';
import SlideLayout from '../components/SlideLayout';
import { GitBranch, Shield, Users } from 'lucide-react';

const Slide11CAandRBAC: React.FC<SlideProps> = (props) => {
  const caSignals = [
    'User / Group / Role', 'Vị trí địa lý (Location)',
    'Trạng thái thiết bị (Device)', 'Mức độ rủi ro đăng nhập',
    'Ứng dụng được truy cập', 'Loại Client App',
    'Sign-in Risk', 'User Risk (P2)',
  ];

  const rbacRoles = [
    { role: 'Global Administrator', scope: 'Tenant', access: 'Toàn quyền quản lý tenant', color: 'var(--red)' },
    { role: 'User Administrator', scope: 'Directory', access: 'Quản lý user & group', color: 'var(--orange)' },
    { role: 'Owner', scope: 'Resource Group', access: 'Toàn quyền resource & RBAC', color: 'var(--ch2)' },
    { role: 'Contributor', scope: 'Resource Group', access: 'Tạo/sửa/xóa resource', color: 'var(--ch1)' },
    { role: 'Reader', scope: 'Subscription', access: 'Chỉ xem, không thay đổi', color: 'var(--text-3)' },
  ];

  return (
    <SlideLayout {...props} chapter="ch2" chapterLabel="Chương 2 · Cơ sở lý thuyết">
      <h2 className="slide-title">Conditional Access & RBAC</h2>
      <p className="slide-subtitle">"Trái tim" của hệ thống Zero Trust — kiểm soát truy cập dựa trên điều kiện và phân quyền theo vai trò</p>

      <div className="grid-2" style={{ flex: 1, gap: 20 }}>
        {/* Conditional Access */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderTop: '4px solid var(--ch2)', borderRadius: 10, padding: '18px 20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <div className="icon-box purple"><GitBranch size={18} color="#c4b8ff" /></div>
              <div style={{ fontSize: 15, fontWeight: 800, color: 'var(--text)' }}>Conditional Access</div>
            </div>

            <div style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.6, marginBottom: 14 }}>
              Công cụ mạnh mẽ nhất để thực thi Zero Trust. Tạo chính sách dạng <strong style={{ color: 'var(--text)' }}>"IF-THEN"</strong> dựa trên hơn 20+ tín hiệu khác nhau.
            </div>

            <div style={{ fontFamily: 'JetBrains Mono, monospace', background: '#0a0a18', borderRadius: 6, padding: '12px 14px', fontSize: 12.5, color: '#a8d8ff', marginBottom: 14 }}>
              <span style={{ color: '#ff9999' }}>IF</span> [Signals] <span style={{ color: '#ff9999' }}>THEN</span> [Allow | Block | Require MFA]
            </div>

            <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--text-3)', marginBottom: 8 }}>Các tín hiệu đánh giá</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {caSignals.map((s) => (
                <div key={s} style={{ background: 'var(--surface-2)', border: '1px solid var(--border-2)', borderRadius: 4, padding: '3px 9px', fontSize: 11.5, color: 'var(--text-2)', fontWeight: 500 }}>
                  {s}
                </div>
              ))}
            </div>
          </div>

          <div className="highlight purple">
            <strong>Trong đồ án:</strong> 4 policies — CA01 (Admin MFA), CA02 (Block Guest Azure), CA03 (All Users MFA), CA04 (User Risk Policy). Tất cả tạo ở Report-only trước → chuyển sang On.
          </div>
        </div>

        {/* RBAC */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderTop: '4px solid var(--ch4)', borderRadius: 10, padding: '18px 20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <div className="icon-box green"><Shield size={18} color="#6edeb4" /></div>
              <div style={{ fontSize: 15, fontWeight: 800, color: 'var(--text)' }}>Role-Based Access Control (RBAC)</div>
            </div>

            <div style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.6, marginBottom: 14 }}>
              Phân quyền chi tiết theo vai trò. Thay vì gán quyền trực tiếp cho user → gán cho <strong style={{ color: 'var(--text)' }}>Security Groups</strong> theo các scope khác nhau.
            </div>

            <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--text-3)', marginBottom: 10 }}>Built-in Roles sử dụng</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {rbacRoles.map((r) => (
                <div key={r.role} style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'var(--surface-2)', borderRadius: 6, padding: '8px 12px' }}>
                  <div style={{ background: r.color + '22', border: `1px solid ${r.color}44`, borderRadius: 4, padding: '2px 8px', fontSize: 11, fontWeight: 700, color: r.color, minWidth: 130 }}>
                    {r.role}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-3)', minWidth: 100 }}>{r.scope}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-2)' }}>{r.access}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 8, padding: '14px 16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <Users size={14} color="var(--text-3)" />
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.07em' }}>Scope phân cấp</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 13, color: 'var(--text-2)', flexWrap: 'wrap' }}>
              {['Tenant', '>', 'Subscription', '>', 'Resource Group', '>', 'Resource'].map((item) => (
                <span key={item} style={{ color: item === '>' ? 'var(--text-3)' : 'var(--text)' }}>{item}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
};

export default Slide11CAandRBAC;
