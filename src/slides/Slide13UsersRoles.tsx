import React from 'react';
import type { SlideProps } from '../types';
import SlideLayout from '../components/SlideLayout';
import { UserCog, Users, Code, UserX, ShieldAlert } from 'lucide-react';

const roles = [
  {
    key: 'it',
    label: 'IT Admin',
    count: 4,
    icon: <UserCog size={20} />,
    color: 'var(--ch1)',
    group: 'IT-Group',
    azureRole: 'Global Admin / User Admin',
    rbac: 'Owner @ IT-Group RG',
    responsibilities: [
      'Quản trị toàn bộ tenant Entra ID',
      'Cấu hình Azure resources & services',
      'Quản lý license Microsoft 365',
      'Giám sát bảo mật hệ thống',
      'Xử lý vấn đề kỹ thuật khẩn cấp',
    ],
  },
  {
    key: 'hr',
    label: 'HR Staff',
    count: 4,
    icon: <Users size={20} />,
    color: 'var(--orange)',
    group: 'HR-Group',
    azureRole: 'Reader (dir)',
    rbac: 'Contributor @ HR-Group RG',
    responsibilities: [
      'Quản lý hồ sơ nhân viên',
      'Tuyển dụng và đánh giá hiệu suất',
      'Quản lý nghỉ phép nội bộ',
      'Chia sẻ tài liệu nhân sự',
    ],
  },
  {
    key: 'dev',
    label: 'Developer',
    count: 4,
    icon: <Code size={20} />,
    color: 'var(--ch2)',
    group: 'Dev-Group',
    azureRole: 'None (dir)',
    rbac: 'Contributor @ Dev-Group RG',
    responsibilities: [
      'Phát triển ứng dụng web & mobile',
      'DevOps và triển khai dịch vụ Azure',
      'Viết code và test sandbox',
      'Quản lý môi trường phát triển',
    ],
  },
  {
    key: 'guest',
    label: 'External Guest',
    count: 4,
    icon: <UserX size={20} />,
    color: 'var(--text-3)',
    group: 'Ex-Guest',
    azureRole: 'Guest (B2B)',
    rbac: 'Reader hạn chế',
    responsibilities: [
      'Đối tác, nhà thầu, freelancer',
      'Mời qua B2B collaboration / email',
      'Chỉ xem tài liệu SharePoint',
      'Tham gia họp Teams cơ bản',
    ],
  },
];

const Slide13UsersRoles: React.FC<SlideProps> = (props) => {
  return (
    <SlideLayout {...props} chapter="ch3" chapterLabel="Chương 3 · Thiết kế hệ thống">
      <h2 className="slide-title">Phân loại Users & Roles</h2>
      <p className="slide-subtitle">Tổng cộng 16 users thuộc 4 vai trò chính + 2 tài khoản break-glass đặc biệt</p>

      <div className="grid-4" style={{ marginBottom: 16 }}>
        {roles.map((role) => (
          <div key={role.key} style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderTop: `4px solid ${role.color}`,
            borderRadius: 10,
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 36, height: 36, borderRadius: 8, background: role.color + '22', color: role.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {role.icon}
              </div>
              <div>
                <div style={{ fontSize: 15, fontWeight: 800, color: 'var(--text)' }}>{role.label}</div>
                <div style={{ fontSize: 11, color: role.color, fontWeight: 700 }}>×{role.count} users</div>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <div style={{ fontSize: 11.5, display: 'flex', gap: 6 }}><span style={{ color: 'var(--text-3)', minWidth: 46 }}>Group:</span><span style={{ color: 'var(--text-2)', fontWeight: 600 }}>{role.group}</span></div>
              <div style={{ fontSize: 11.5, display: 'flex', gap: 6 }}><span style={{ color: 'var(--text-3)', minWidth: 46 }}>Dir role:</span><span style={{ color: 'var(--text-2)' }}>{role.azureRole}</span></div>
              <div style={{ fontSize: 11.5, display: 'flex', gap: 6 }}><span style={{ color: 'var(--text-3)', minWidth: 46 }}>RBAC:</span><span style={{ color: 'var(--text-2)' }}>{role.rbac}</span></div>
            </div>
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: 8 }}>
              <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-3)', marginBottom: 6 }}>Trách nhiệm</div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 4 }}>
                {role.responsibilities.map((r) => (
                  <li key={r} style={{ fontSize: 12, color: 'var(--text-2)', display: 'flex', gap: 6, lineHeight: 1.5 }}>
                    <span style={{ color: role.color, flexShrink: 0, marginTop: 3 }}>·</span>
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      {/* Break-glass */}
      <div style={{ background: 'var(--red-dim)', border: '1px solid var(--red)', borderRadius: 10, padding: '14px 18px', display: 'flex', gap: 14, alignItems: 'flex-start' }}>
        <div style={{ width: 40, height: 40, background: 'var(--red)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <ShieldAlert size={20} color="#fff" />
        </div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 800, color: '#ff9999', marginBottom: 4 }}>2 Break-Glass Accounts — Dùng khi khẩn cấp</div>
          <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
            <div style={{ fontSize: 13, color: '#ffcccc' }}><strong>User 1:</strong> admin@umters.onmicrosoft.com — Global Administrator</div>
            <div style={{ fontSize: 13, color: '#ffcccc' }}><strong>User 2:</strong> admin@nhontrachcfs.edu.vn — Global Administrator</div>
          </div>
          <div style={{ fontSize: 12, color: '#ff9999', marginTop: 6 }}>MFA tạm thời disabled · PIM (Just-in-time) · Chỉ kích hoạt khi hệ thống gặp sự cố nghiêm trọng</div>
        </div>
      </div>
    </SlideLayout>
  );
};

export default Slide13UsersRoles;
