import React from 'react';
import type { SlideProps } from '../types';
import SlideLayout from '../components/SlideLayout';
import { Users, Mail, Share2, MessageSquare } from 'lucide-react';

const Slide16Groups: React.FC<SlideProps> = (props) => {
  const secGroups = [
    { name: 'IT-Group', members: '4 IT Admins', color: 'var(--ch1)', use: 'CA Policy scope + RBAC Owner @ IT-Group RG + Directory roles' },
    { name: 'HR-Group', members: '4 HR Staff', color: 'var(--orange)', use: 'CA Policy scope + RBAC Contributor @ HR-Group RG' },
    { name: 'Dev-Group', members: '4 Developers', color: 'var(--ch2)', use: 'CA Policy scope + RBAC Contributor @ Dev-Group RG' },
    { name: 'Ex-Guest', members: '4 External Guests', color: 'var(--text-3)', use: 'CA02 block Azure Mgmt · MFA bắt buộc · B2B only' },
  ];

  return (
    <SlideLayout {...props} chapter="ch3" chapterLabel="Chương 3 · Thiết kế hệ thống">
      <h2 className="slide-title">Thiết kế Groups</h2>
      <p className="slide-subtitle">4 Security Groups + 1 Microsoft 365 Group — phân loại theo chức năng và mục đích sử dụng</p>

      <div className="grid-2" style={{ flex: 1, gap: 20 }}>
        {/* Security Groups */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ background: 'var(--ch1)', borderRadius: 4, padding: '2px 10px', fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.07em', color: '#fff' }}>Security Groups</div>
            <div style={{ fontSize: 12, color: 'var(--text-3)' }}>Assigned · Dùng cho bảo mật & phân quyền</div>
          </div>

          {secGroups.map((g) => (
            <div key={g.name} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderLeft: `4px solid ${g.color}`, borderRadius: 10, padding: '14px 16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                <div style={{ background: g.color + '22', border: `1px solid ${g.color}44`, borderRadius: 6, padding: '4px 10px', fontSize: 13, fontWeight: 800, color: g.color }}>
                  {g.name}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Users size={13} color="var(--text-3)" />
                  <span style={{ fontSize: 12, color: 'var(--text-3)' }}>{g.members}</span>
                </div>
              </div>
              <div style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.6 }}>{g.use}</div>
            </div>
          ))}

          <div style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 8, padding: '12px 14px', fontSize: 13, color: 'var(--text-2)', lineHeight: 1.7 }}>
            <strong style={{ color: 'var(--text)' }}>Lợi ích:</strong> Thay vì gán quyền riêng lẻ cho từng user → chỉ cần gán cho group. Thêm nhân viên mới chỉ cần add vào group.
          </div>
        </div>

        {/* M365 Group */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ background: 'var(--teal-dim)', borderRadius: 4, padding: '2px 10px', fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.07em', color: '#80e8ff' }}>Microsoft 365 Group</div>
            <div style={{ fontSize: 12, color: 'var(--text-3)' }}>Cộng tác & giao tiếp nội bộ</div>
          </div>

          <div style={{ background: 'var(--surface)', border: '1px solid var(--teal)', borderRadius: 10, overflow: 'hidden' }}>
            <div style={{ background: 'var(--teal-dim)', padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 36, height: 36, background: 'var(--teal)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Users size={18} color="#000" />
              </div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 800, color: '#000' }}>Allcompany</div>
                <div style={{ fontSize: 11, color: '#005a70' }}>Tất cả user nội bộ (IT, HR, Dev)</div>
              </div>
            </div>
            <div style={{ padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--text-3)', marginBottom: 4 }}>Tự động cấp phát khi tạo group</div>
              {[
                { icon: <Mail size={14} color="var(--ch1)" />, label: 'Shared Mailbox', desc: 'allcompany@nhontrachcfs.edu.vn — thông báo toàn công ty' },
                { icon: <Share2 size={14} color="var(--orange)" />, label: 'SharePoint Site', desc: 'Kho tài liệu chung: policy, đào tạo, biểu mẫu, hợp đồng' },
                { icon: <MessageSquare size={14} color="var(--ch2)" />, label: 'Teams Channel', desc: 'Kênh Default "Allcompany" — họp, thảo luận, chia sẻ file' },
              ].map((item) => (
                <div key={item.label} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', background: 'var(--surface-2)', borderRadius: 8, padding: '10px 12px' }}>
                  <div style={{ marginTop: 2 }}>{item.icon}</div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)', marginBottom: 3 }}>{item.label}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-2)', lineHeight: 1.5 }}>{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="highlight green">
            <strong>Note:</strong> External Guest không được thêm vào group Allcompany để tránh lộ thông tin nhạy cảm của công ty.
          </div>

          <div style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 8, padding: '12px 14px' }}>
            <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--text-3)', marginBottom: 8 }}>Kết hợp hai loại group</div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', fontSize: 13, color: 'var(--text-2)' }}>
              <div style={{ background: 'var(--ch1)', borderRadius: 4, padding: '2px 8px', fontSize: 11, color: '#fff', fontWeight: 700, whiteSpace: 'nowrap' }}>Security Groups</div>
              <div style={{ color: 'var(--text-3)' }}>Kiểm soát bảo mật + RBAC</div>
            </div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', fontSize: 13, color: 'var(--text-2)', marginTop: 6 }}>
              <div style={{ background: 'var(--teal-dim)', borderRadius: 4, padding: '2px 8px', fontSize: 11, color: '#80e8ff', fontWeight: 700, whiteSpace: 'nowrap' }}>M365 Group</div>
              <div style={{ color: 'var(--text-3)' }}>Cộng tác & giao tiếp nội bộ</div>
            </div>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
};

export default Slide16Groups;
