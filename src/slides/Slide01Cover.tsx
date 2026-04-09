import React from 'react';
import type { SlideProps } from '../types';
import { Shield, Users, Lock, Cloud } from 'lucide-react';

const Slide01Cover: React.FC<SlideProps> = () => {
  const members = [
    { name: 'Nguyễn Quốc Minh', mssv: '2403700068' },
    { name: 'Phan Hữu Bình Nguyên', mssv: '2403700211' },
    { name: 'Võ Nguyễn Tấn Tài', mssv: '2403700235' },
    { name: 'Lê Văn Long', mssv: '2403700247' },
    { name: 'Trần Hùng Khang', mssv: '2403700188' },
  ];

  return (
    <div className="slide" style={{ justifyContent: 'center', alignItems: 'center' }}>
      {/* Top accent bar */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'var(--azure)' }} />

      <div style={{ width: '100%', maxWidth: 900, padding: '0 60px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0 }}>
        {/* University */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 32 }}>
          <div style={{ width: 48, height: 48, background: 'var(--azure)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Shield size={28} color="#fff" />
          </div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-3)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>UMT · Trường Đại học Quản lý & Công nghệ TP.HCM</div>
            <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 2 }}>GVHD: Nguyễn Thanh Phong</div>
          </div>
        </div>

        {/* Decorative icons row */}
        <div style={{ display: 'flex', gap: 16, marginBottom: 28 }}>
          {[
            { icon: <Shield size={18} />, label: 'IAM', color: 'var(--azure)' },
            { icon: <Users size={18} />, label: 'USERS', color: 'var(--purple)' },
            { icon: <Lock size={18} />, label: 'MFA', color: 'var(--teal)' },
            { icon: <Cloud size={18} />, label: 'AZURE', color: 'var(--green)' },
          ].map((item) => (
            <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 6, padding: '6px 12px', color: item.color, fontSize: 11, fontWeight: 700, letterSpacing: '0.06em' }}>
              {item.icon}
              {item.label}
            </div>
          ))}
        </div>

        {/* Main Title */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--azure-bright)', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 14 }}>ĐỒ ÁN MÔN HỌC</div>
          <h1 style={{ fontSize: 42, fontWeight: 900, color: 'var(--text)', lineHeight: 1.15, marginBottom: 12 }}>
            Thiết kế hệ thống
          </h1>
          <h1 style={{ fontSize: 42, fontWeight: 900, color: 'var(--azure-bright)', lineHeight: 1.15, marginBottom: 12 }}>
            Identity & Access Management
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
            <div style={{ height: 2, width: 40, background: 'var(--border-2)' }} />
            <h2 style={{ fontSize: 20, fontWeight: 600, color: 'var(--text-2)' }}>
              trên Microsoft Entra ID (Azure AD)
            </h2>
            <div style={{ height: 2, width: 40, background: 'var(--border-2)' }} />
          </div>
        </div>

        {/* Divider */}
        <div style={{ width: '100%', height: '1px', background: 'var(--border)', marginBottom: 28 }} />

        {/* Team */}
        <div style={{ width: '100%', display: 'flex', gap: 40, justifyContent: 'center' }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 14 }}>Thành viên nhóm</div>
            <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', justifyContent: 'center' }}>
              {members.map((m) => (
                <div key={m.mssv} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                  <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'var(--surface-2)', border: '2px solid var(--azure)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 800, color: 'var(--azure-bright)' }}>
                    {m.name.split(' ').pop()?.charAt(0)}
                  </div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text)', whiteSpace: 'nowrap' }}>{m.name}</div>
                  {m.mssv !== '—' && (
                    <div style={{ fontSize: 10, color: 'var(--text-3)', fontFamily: 'JetBrains Mono, monospace' }}>{m.mssv}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Year */}
        <div style={{ marginTop: 28, fontSize: 12, color: 'var(--text-3)', fontWeight: 500 }}>
          TP. Hồ Chí Minh · Tháng 01 – 03 / 2026
        </div>
      </div>

      {/* Bottom accent */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '4px', background: 'var(--azure)' }} />
    </div>
  );
};

export default Slide01Cover;
