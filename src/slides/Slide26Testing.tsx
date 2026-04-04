import React from 'react';
import type { SlideProps } from '../types';
import SlideLayout from '../components/SlideLayout';
import { ShieldAlert, LogIn, Monitor, XCircle, CheckCircle } from 'lucide-react';

const Slide26Testing: React.FC<SlideProps> = (props) => {
  return (
    <SlideLayout {...props} chapter="end" chapterLabel="Chương 5 · Kiểm thử & Đánh giá">
      <h2 className="slide-title">Kịch bản kiểm thử</h2>
      <p className="slide-subtitle">Mô phỏng các tình huống thực tế để xác nhận hệ thống hoạt động đúng thiết kế</p>

      <div className="grid-2" style={{ flex: 1, gap: 16 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {/* Test 1 */}
          <div className="card" style={{ padding: '16px' }}>
            <div style={{ display: 'flex', gap: 12 }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--surface-2)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <LogIn size={16} color="var(--ch1)" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)', marginBottom: 4 }}>Kịch bản 1: IT Admin đăng nhập mới</div>
                <div style={{ fontSize: 12, color: 'var(--text-3)', marginBottom: 10 }}>Dùng Private/Incognito browser đăng nhập portal.azure.com.</div>
                <div style={{ background: 'var(--surface-2)', borderRadius: 6, padding: '8px 10px', display: 'flex', gap: 8, alignItems: 'center' }}>
                  <CheckCircle size={14} color="var(--green)" />
                  <span style={{ fontSize: 12, color: 'var(--text-2)' }}>Tenant yêu cầu đăng ký + xác thực MFA thành công.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Test 2 */}
          <div className="card" style={{ padding: '16px' }}>
            <div style={{ display: 'flex', gap: 12 }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--surface-2)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <ShieldAlert size={16} color="var(--orange)" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)', marginBottom: 4 }}>Kịch bản 2: Developer truy cập HR-Group</div>
                <div style={{ fontSize: 12, color: 'var(--text-3)', marginBottom: 10 }}>Một Developer thử mở tài nguyên bên trong HR-Group RG.</div>
                <div style={{ background: 'var(--surface-2)', borderRadius: 6, padding: '8px 10px', display: 'flex', gap: 8, alignItems: 'center' }}>
                  <XCircle size={14} color="var(--red)" />
                  <span style={{ fontSize: 12, color: 'var(--text-2)' }}>Bị từ chối quyền (403). RBAC hoạt động đúng scope.</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {/* Test 3 */}
          <div className="card" style={{ padding: '16px' }}>
            <div style={{ display: 'flex', gap: 12 }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--surface-2)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Monitor size={16} color="var(--teal)" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)', marginBottom: 4 }}>Kịch bản 3: Guest truy cập Azure Portal</div>
                <div style={{ fontSize: 12, color: 'var(--text-3)', marginBottom: 10 }}>Guest (Ex-Guest) đăng nhập portal.azure.com.</div>
                <div style={{ background: 'var(--surface-2)', borderRadius: 6, padding: '8px 10px', display: 'flex', gap: 8, alignItems: 'center' }}>
                  <XCircle size={14} color="var(--red)" />
                  <span style={{ fontSize: 12, color: 'var(--text-2)' }}>Báo lỗi bị block bởi Conditional Access Policy (CA02).</span>
                </div>
              </div>
            </div>
          </div>

          <div className="highlight green" style={{ marginTop: 'auto' }}>
            <strong>Đánh giá:</strong> Hệ thống hoạt động chính xác theo thiết kế. Không ghi nhận bypass policy hay quyền hạn vượt mức (over-privileged) trong tất cả kịch bản giả lập.
          </div>
        </div>
      </div>
    </SlideLayout>
  );
};

export default Slide26Testing;
