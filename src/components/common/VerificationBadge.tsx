import React from 'react';
import { BookOpen, CheckCircle2, Clock } from 'lucide-react';
import { VerificationStatus } from '../../types/curriculum';

interface VerificationBadgeProps {
  status: VerificationStatus;
}

const STATUS_META: Record<
  VerificationStatus,
  { label: string; className: string; Icon: React.ComponentType<{ size?: number }> }
> = {
  'verified-textbook': {
    label: 'Chuẩn SGK KNTT',
    className: 'status-label status-verified',
    Icon: CheckCircle2,
  },
  supplementary: {
    label: 'Kiến thức mở rộng',
    className: 'status-label status-supplementary',
    Icon: BookOpen,
  },
  'pending-review': {
    label: 'Đang rà soát chi tiết',
    className: 'status-label status-pending',
    Icon: Clock,
  },
};

export const VerificationBadge: React.FC<VerificationBadgeProps> = ({ status }) => {
  const meta = STATUS_META[status];
  const IconComponent = meta.Icon;

  return (
    <span className={meta.className}>
      <IconComponent size={14} />
      <span>{meta.label}</span>
    </span>
  );
};
