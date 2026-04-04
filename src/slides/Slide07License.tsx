import React from 'react';
import type { SlideProps } from '../types';
import SlideLayout from '../components/SlideLayout';
import { Check, X, Minus } from 'lucide-react';

const Slide07License: React.FC<SlideProps> = (props) => {
  type FeatureStatus = 'yes' | 'no' | 'partial';

  const features: { name: string; free: FeatureStatus; p1: FeatureStatus; p2: FeatureStatus }[] = [
    { name: 'Quản lý User & Group cơ bản', free: 'yes', p1: 'yes', p2: 'yes' },
    { name: 'Single Sign-On (SSO)', free: 'yes', p1: 'yes', p2: 'yes' },
    { name: 'Multi-Factor Authentication (MFA)', free: 'partial', p1: 'yes', p2: 'yes' },
    { name: 'Conditional Access Policies', free: 'no', p1: 'yes', p2: 'yes' },
    { name: 'Authentication Methods Management', free: 'no', p1: 'yes', p2: 'yes' },
    { name: 'Device Management', free: 'no', p1: 'yes', p2: 'yes' },
    { name: 'Entra ID Protection (Risk-based)', free: 'no', p1: 'no', p2: 'yes' },
    { name: 'Privileged Identity Management (PIM)', free: 'no', p1: 'no', p2: 'yes' },
    { name: 'User Risk Policy', free: 'no', p1: 'no', p2: 'yes' },
    { name: 'Identity Governance', free: 'no', p1: 'no', p2: 'yes' },
    { name: 'Detailed Security Reports', free: 'no', p1: 'partial', p2: 'yes' },
  ];

  const StatusIcon = ({ status }: { status: FeatureStatus }) => {
    if (status === 'yes') return <div style={{ display: 'flex', justifyContent: 'center' }}><Check size={15} color="var(--green)" /></div>;
    if (status === 'no') return <div style={{ display: 'flex', justifyContent: 'center' }}><X size={15} color="var(--red)" /></div>;
    return <div style={{ display: 'flex', justifyContent: 'center' }}><Minus size={15} color="var(--orange)" /></div>;
  };

  return (
    <SlideLayout {...props} chapter="ch2" chapterLabel="Chương 2 · Cơ sở lý thuyết" scrollable>
      <h2 className="slide-title">Phiên bản License Entra ID</h2>
      <p className="slide-subtitle">So sánh tính năng giữa Free, P1 và P2 — nhóm sử dụng <strong style={{ color: 'var(--azure-bright)' }}>Entra ID P2</strong></p>

      <div style={{ marginBottom: 20, display: 'flex', gap: 16 }}>
        {[
          { tier: 'Free', desc: 'Chức năng cơ bản: User, Group, SSO đơn giản', color: 'var(--text-3)', bg: 'var(--surface)' },
          { tier: 'P1', desc: 'Conditional Access, Device Mgmt, Auth methods', color: 'var(--ch1)', bg: 'var(--azure-dim)' },
          { tier: 'P2 ★', desc: 'PIM, Risk-based CA, Identity Protection đầy đủ', color: '#fff', bg: 'var(--ch2)' },
        ].map((l) => (
          <div key={l.tier} style={{ flex: 1, background: l.bg, border: `1px solid ${l.color}44`, borderRadius: 10, padding: '16px 20px' }}>
            <div style={{ fontSize: 20, fontWeight: 900, color: l.color, marginBottom: 6 }}>{l.tier}</div>
            <div style={{ fontSize: 13, color: l.tier === 'P2 ★' ? '#ddd5ff' : 'var(--text-2)', lineHeight: 1.6 }}>{l.desc}</div>
          </div>
        ))}
      </div>

      <table className="data-table">
        <thead>
          <tr>
            <th style={{ width: '50%' }}>Tính năng</th>
            <th style={{ textAlign: 'center' }}>Free</th>
            <th style={{ textAlign: 'center' }}>P1</th>
            <th style={{ textAlign: 'center', background: 'var(--purple-dim)', color: '#e0d5ff' }}>P2 ★</th>
          </tr>
        </thead>
        <tbody>
          {features.map((f) => (
            <tr key={f.name}>
              <td style={{ color: 'var(--text)', fontWeight: 500 }}>{f.name}</td>
              <td><StatusIcon status={f.free} /></td>
              <td><StatusIcon status={f.p1} /></td>
              <td style={{ background: 'var(--purple-dim)22' }}><StatusIcon status={f.p2} /></td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="highlight purple" style={{ marginTop: 16 }}>
        <strong>Quyết định chọn P2:</strong> Nhóm chọn Entra ID P2 để khai thác Conditional Access + risk-based conditions, PIM và Identity Protection — tính năng không có ở P1 nhưng phổ biến trong doanh nghiệp lớn.
      </div>
    </SlideLayout>
  );
};

export default Slide07License;
