import React from 'react';

interface NotificationBadgeProps {
  count: number;
  className?: string;
}

export const NotificationBadge: React.FC<NotificationBadgeProps> = ({ count, className = '' }) => {
  if (count <= 0) return null;
  return (
    <span
      className={`inline-flex items-center justify-center min-w-[17px] h-[17px] px-1 rounded-full bg-[#D64545] text-white text-[10px] font-bold leading-none tabular-nums shadow-xs ${className}`}
      aria-label={`${count} notifikasi belum dibaca`}
    >
      {count > 9 ? '9+' : count}
    </span>
  );
};
