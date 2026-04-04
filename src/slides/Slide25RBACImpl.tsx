import React from 'react';
import type { SlideProps } from '../types';
import SlideLayout from '../components/SlideLayout';
import { Network, Database, Shield } from 'lucide-react';

const Slide25RBACImpl: React.FC<SlideProps> = (props) => {
  return (
    <SlideLayout {...props} chapter="ch4" chapterLabel="Chương 4 · Triển khai thực tế">
      <h2 className="slide-title">Triển khai RBAC Assignments</h2>
      <p className="slide-subtitle">Quá trình gán quyền theo scope Resource Group để tuân thủ Least Privilege (4.5)</p>

      <div className="grid-2" style={{ flex: 1, gap: 24 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card bordered-left" style={{ borderLeftColor: 'var(--teal)', padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--teal)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Database size={18} color="#000" />
              </div>
              <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--text)' }}>1. Tạo Resource Groups</div>
            </div>

            <div style={{ fontSize: 13, color: 'var(--text-3)', marginBottom: 12 }}>
              Vào Azure Portal → Resource groups → Create. Thiết lập các group tương ứng theo thiết kế:
            </div>
            
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {['IT-Group', 'Dev-Group', 'HR-Group'].map((rg) => (
                <div key={rg} style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 6, padding: '8px 12px', fontSize: 13, fontWeight: 600, color: 'var(--text-2)' }}>
                  {rg}
                </div>
              ))}
            </div>
          </div>

          <div className="card bordered-left" style={{ borderLeftColor: 'var(--ch1)', padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--ch1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Network size={18} color="#fff" />
              </div>
              <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--text)' }}>2. Gán quyền tại Resource Group</div>
            </div>

            <div style={{ fontSize: 13, color: 'var(--text-3)', marginBottom: 12 }}>
              Chọn từng Resource Group → Access control (IAM) → Add role assignment.
            </div>

            <table className="data-table">
              <thead>
                <tr>
                  <th>Scope</th>
                  <th>Assignee (Group)</th>
                  <th>Role</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ color: 'var(--text)' }}>IT-Group RG</td>
                  <td>IT-Group</td>
                  <td style={{ fontWeight: 600, color: 'var(--red)' }}>Owner</td>
                </tr>
                <tr>
                  <td style={{ color: 'var(--text)' }}>Dev-Group RG</td>
                  <td>Dev-Group</td>
                  <td style={{ fontWeight: 600, color: 'var(--azure-bright)' }}>Contributor</td>
                </tr>
                <tr>
                  <td style={{ color: 'var(--text)' }}>HR-Group RG</td>
                  <td>HR-Group</td>
                  <td style={{ fontWeight: 600, color: 'var(--azure-bright)' }}>Contributor</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
           <div className="card" style={{ borderTop: '4px solid var(--purple)', padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--purple)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Shield size={18} color="#fff" />
              </div>
              <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--text)' }}>3. Gán quyền tại Subscription</div>
            </div>

            <div style={{ fontSize: 13, color: 'var(--text-3)', marginBottom: 12 }}>
              Azure Portal → Subscriptions → Chọn subscription → Access control (IAM) → Add role assignment.
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ background: 'var(--surface-2)', padding: '12px', border: '1px solid var(--border)', borderRadius: 8 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)', marginBottom: 4 }}>Tất cả user nội bộ (nhóm Allcompany)</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 12, color: 'var(--text-2)' }}>Role: </span>
                  <span className="tag" style={{ background: 'var(--surface-3)', color: 'var(--text-2)' }}>Reader</span>
                </div>
              </div>
              
              <div style={{ background: 'var(--surface-2)', padding: '12px', border: '1px dashed var(--red)', borderRadius: 8 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--red)', marginBottom: 4 }}>Hai break-glass accounts</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 12, color: 'var(--text-2)' }}>Role: </span>
                  <span className="tag red">Owner</span>
                </div>
              </div>
            </div>
          </div>

          <div className="highlight">
            Đảm bảo quyền hạn được cấp chính xác theo mục đích công việc của từng phòng ban, tuân thủ nghiêm ngặt <strong>Least Privilege</strong>.
          </div>
        </div>
      </div>
    </SlideLayout>
  );
};

export default Slide25RBACImpl;
