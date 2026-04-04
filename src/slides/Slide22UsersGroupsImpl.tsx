import React from 'react';
import type { SlideProps } from '../types';
import SlideLayout from '../components/SlideLayout';
import { UserPlus, FolderPlus, Link } from 'lucide-react';

const Slide22UsersGroupsImpl: React.FC<SlideProps> = (props) => {
  return (
    <SlideLayout {...props} chapter="ch4" chapterLabel="Chương 4 · Triển khai thực tế">
      <h2 className="slide-title">Tạo Users & Groups</h2>
      <p className="slide-subtitle">Triển khai thủ công hoặc qua bulk create (4.2)</p>

      <div className="grid-2" style={{ flex: 1, gap: 20 }}>
        {/* Users */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="card bordered-left" style={{ borderLeftColor: 'var(--ch1)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <UserPlus size={18} color="var(--ch1)" />
              <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--text)' }}>1. Quá trình tạo Users</div>
            </div>
            
            <div style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.6, marginBottom: 12 }}>
              Vào Microsoft Entra ID → Users → New user. Tạo tổng cộng 16 user cho 4 vai trò.
            </div>

            <table className="data-table" style={{ marginBottom: 12 }}>
              <thead>
                <tr>
                  <th>Vai trò</th>
                  <th>Số lượng</th>
                  <th>Phương pháp</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ color: 'var(--text)' }}>IT / HR / Dev</td>
                  <td>12</td>
                  <td>New User (Bulk)</td>
                </tr>
                <tr>
                  <td style={{ color: 'var(--text)' }}>External Guest</td>
                  <td>4</td>
                  <td>Invite (B2B)</td>
                </tr>
              </tbody>
            </table>

            <div style={{ background: 'var(--surface-2)', padding: '10px', borderRadius: 6, fontSize: 12, color: 'var(--text-3)' }}>
              <span style={{ fontWeight: 700, color: 'var(--text)' }}>License Assignment:</span> Gán gói Entra ID P2 + Microsoft 365 Business Standard cho 12 user nội bộ.
            </div>
          </div>
        </div>

        {/* Groups */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="card bordered-left" style={{ borderLeftColor: 'var(--purple)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <FolderPlus size={18} color="var(--purple)" />
              <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--text)' }}>2. Quá trình tạo Groups</div>
            </div>

            <div style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.6, marginBottom: 12 }}>
              Vào Microsoft Entra ID → Groups → New group. Tạo các Security và M365 groups.
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 14 }}>
              {[
                { name: 'IT-Group', type: 'Security (Assigned)' },
                { name: 'HR-Group', type: 'Security (Assigned)' },
                { name: 'Dev-Group', type: 'Security (Assigned)' },
                { name: 'Ex-Guest', type: 'Security (Assigned)' },
                { name: 'Allcompany', type: 'Microsoft 365' },
              ].map(g => (
                <div key={g.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--surface-2)', padding: '6px 12px', borderRadius: 6 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>{g.name}</span>
                  <span className="tag" style={{ background: g.type.includes('365') ? 'var(--teal-dim)' : 'var(--purple-dim)', color: g.type.includes('365') ? '#80e8ff' : '#c4b8ff' }}>{g.type}</span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'var(--surface-2)', border: '1px dashed var(--border)', padding: '10px', borderRadius: 6 }}>
              <Link size={14} color="var(--text-3)" />
              <div style={{ fontSize: 12, color: 'var(--text-2)' }}>Add 12 internal users vào Allcompany group để hệ thống auto generate mailbox/teams/sharepoint.</div>
            </div>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
};

export default Slide22UsersGroupsImpl;
