import React from 'react';
import { CheckCircle2, Info } from 'lucide-react';

interface ToastNotificationProps {
  message: string;
  type?: 'success' | 'info';
}

export const ToastNotification: React.FC<ToastNotificationProps> = ({
  message,
  type = 'success',
}) => {
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 left-1/2 -translate-x-1/2 w-[calc(100%-32px)] max-w-[398px] z-50 bg-[#173F20] text-[#FFFDF5] rounded-2xl px-4 py-3 shadow-lg flex items-center gap-2.5 text-[13px] font-medium"
    >
      {type === 'success' ? (
        <CheckCircle2 className="w-4 h-4 text-[#F5E99A] shrink-0" />
      ) : (
        <Info className="w-4 h-4 text-[#F5E99A] shrink-0" />
      )}
      <span className="leading-snug">{message}</span>
    </div>
  );
};
