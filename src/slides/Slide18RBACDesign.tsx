import React from 'react';
import type { SlideProps } from '../types';
import SlideLayout from '../components/SlideLayout';
import { Layers, Settings, Code, Users, MonitorSmartphone } from 'lucide-react';

const Slide18RBACDesign: React.FC<SlideProps> = (props) => {
  const resourceGroups = [
    {
      name: 'IT-Group',
      icon: <Settings size={20} />,
      color: 'var(--ch1)',
      desc: 'Tài nguyên quản trị chung, Log Analytics Workspace, Automation Account, monitoring.',
      who: 'IT-Group',
      role: 'Owner',
      impact: 'Toàn quyền quản lý, giám sát và automation tại môi trường IT.'
    },
    {
      name: 'Dev-Group',
      icon: <Code size={20} />,
      color: 'var(--ch2)',
      desc: 'Môi trường phát triển & sandbox: VM, App Service, Storage Account cho code/test.',
      who: 'Dev-Group',
      role: 'Contributor',
      impact: 'Lập trình viên tạo/sửa/xóa resource thoải mái không ảnh hưởng production.'
    },
    {
      name: 'HR-Group',
      icon: <Users size={20} />,
      color: 'var(--orange)',
      desc: 'Dữ liệu nhân sự nhạy cảm, ứng dụng nội bộ HR, các dịch vụ liên kết.',
      who: 'HR-Group',
      role: 'Contributor / Reader',
      impact: 'Kiểm soát tài liệu nhân sự chặt chẽ, tách biệt hoàn toàn với Dev.'
    }
  ];

  return (
    <SlideLayout {...props} chapter="ch3" chapterLabel="Chương 3 · Thiết kế hệ thống">
      <h2 className="slide-title">Thiết kế RBAC cho Azure Resources</h2>
      <p className="slide-subtitle">Áp dụng Least Privilege — phân quyền theo scope Resource Group</p>

      <div className="grid-2" style={{ flex: 1, gap: 20 }}>
        {/* Resource Groups */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <Layers size={18} color="var(--teal)" />
            <div style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--teal)' }}>Cấu trúc Resource Groups</div>
          </div>

          {resourceGroups.map((rg) => (
            <div key={rg.name} className="card bordered-left" style={{ borderLeftColor: rg.color, padding: '14px 16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                <div style={{ color: rg.color }}>{rg.icon}</div>
                <div style={{ fontSize: 15, fontWeight: 800, color: 'var(--text)' }}>{rg.name}</div>
              </div>
              <div style={{ fontSize: 13, color: 'var(--text-3)', marginBottom: 10 }}>{rg.desc}</div>
              <div style={{ background: 'var(--surface-2)', borderRadius: 6, padding: '8px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-2)' }}>{rg.who}</span>
                <span className={`tag ${rg.role.includes('Owner') ? 'red' : 'azure'}`}>{rg.role}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Assignments */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <MonitorSmartphone size={18} color="var(--purple)" />
            <div style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--purple)' }}>Role Assignments</div>
          </div>

          <div className="card" style={{ padding: '16px 20px', borderTop: '4px solid var(--purple)' }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)', marginBottom: 12 }}>Subscription Level</div>
            
            <div className="rbac-row" style={{ marginBottom: 10 }}>
              <div className="rbac-group">All Internal Users</div>
              <div className="tag" style={{ background: 'var(--surface-3)', color: 'var(--text-2)' }}>Reader</div>
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-3)', marginBottom: 16 }}>Xem tài nguyên tổng quan, không được phép thay đổi.</div>

            <div className="rbac-row" style={{ marginBottom: 10 }}>
              <div className="rbac-group" style={{ color: '#ff9999' }}>Break-glass Accounts</div>
              <div className="tag red">Owner</div>
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-3)', marginBottom: 16 }}>Chỉ dùng lúc khẩn cấp.</div>

            <div style={{ width: '100%', height: 1, background: 'var(--border)', margin: '16px 0' }} />

            <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)', marginBottom: 12 }}>Resource Group Level</div>
            {resourceGroups.map(rg => (
              <div key={rg.name} className="rbac-row" style={{ marginBottom: 8 }}>
                <div style={{ fontSize: 13, color: 'var(--text-2)', display: 'flex', gap: 8 }}>
                  <span style={{ fontWeight: 600, color: rg.color, minWidth: 80 }}>{rg.who}</span>
                  <span style={{ color: 'var(--text-3)' }}>→</span>
                  <span>{rg.name}</span>
                </div>
                <div className={`tag ${rg.role.includes('Owner') ? 'red' : 'azure'}`} style={{ fontSize: 10, padding: '2px 6px' }}>{rg.role}</div>
              </div>
            ))}
          </div>

          <div className="highlight green" style={{ marginTop: 'auto' }}>
            <strong>Kết quả:</strong> Giảm thiểu tác động lan rộng (blast radius) khi xảy ra sự cố. Một Dev bị hack account chỉ có thể phá Dev-Group, không thể chạm vào HR data.
          </div>
        </div>
      </div>
    </SlideLayout>
  );
};

export default Slide18RBACDesign;
