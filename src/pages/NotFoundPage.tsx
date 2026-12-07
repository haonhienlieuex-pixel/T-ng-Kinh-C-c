import React from 'react';
import { Link } from 'react-router-dom';
import { EmptyState } from '../components/common/EmptyState';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="container page-section">
      <EmptyState
        title="404 – Không tìm thấy trang"
        description="Đường dẫn bạn truy cập không tồn tại trong thư viện Tàng Kinh Các."
        action={
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <Link to="/" className="btn-primary">
              Quay về trang chủ
            </Link>
            <Link to="/cong-thuc" className="btn-secondary">
              Thư viện công thức
            </Link>
          </div>
        }
      />
    </div>
  );
};
