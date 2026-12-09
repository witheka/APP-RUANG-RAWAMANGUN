import React, { useState } from 'react';
import { ArrowLeft, Bell } from 'lucide-react';
import { NotificationBadge } from './NotificationBadge';

interface AppHeaderProps {
  variant?: 'brand' | 'subpage';
  title?: string;
  onBack?: () => void;
  onNotificationClick?: () => void;
  unreadCount?: number;
  rightAction?: React.ReactNode;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  variant = 'brand',
  title,
  onBack,
  onNotificationClick,
  unreadCount = 0,
  rightAction,
}) => {
  const [logoFailed, setLogoFailed] = useState(false);

  if (variant === 'brand') {
    return (
      <header className="sticky top-0 z-30 bg-[#FBF7E9]/95 backdrop-blur-sm px-4 h-14 flex items-center justify-between border-b border-[#173F20]/8">
        <div className="flex items-center gap-2.5 min-w-0">
          {!logoFailed ? (
            <img
              src="/images/logo-ruang-rawamangun.png"
              alt="Logo Ruang Rawamangun"
              className="w-10 h-10 object-contain shrink-0"
              referrerPolicy="no-referrer"
              onError={() => setLogoFailed(true)}
            />
          ) : (
            <div className="w-8 h-8 rounded-full bg-[#173F20] text-[#F5E99A] flex items-center justify-center font-bold text-xs shrink-0">
              RR
            </div>
          )}
          <span className="font-bold text-[17px] tracking-tight text-[#173F20] truncate">
            Ruang Rawamangun
          </span>
        </div>

        <button
          type="button"
          onClick={onNotificationClick}
          className="relative min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-[#173F20] hover:bg-[#173F20]/8 active:scale-95 transition-transform focus-visible:outline-2 focus-visible:outline-[#173F20]"
          aria-label="Buka notifikasi"
        >
          <Bell className="w-5 h-5" strokeWidth={2.1} />
          {unreadCount > 0 && (
            <NotificationBadge count={unreadCount} className="absolute top-1.5 right-1.5" />
          )}
        </button>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-30 bg-[#FBF7E9]/95 backdrop-blur-sm px-3 h-14 flex items-center justify-between gap-2 border-b border-[#173F20]/8">
      <div className="w-11 flex items-center justify-start shrink-0">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-[#173F20] hover:bg-[#173F20]/8 active:scale-95 transition-transform focus-visible:outline-2 focus-visible:outline-[#173F20]"
            aria-label="Kembali"
          >
            <ArrowLeft className="w-5 h-5" strokeWidth={2.2} />
          </button>
        )}
      </div>

      <h1 className="text-[15px] font-bold text-[#173F20] text-center truncate flex-1">
        {title}
      </h1>

      <div className="w-11 flex items-center justify-end shrink-0">{rightAction}</div>
    </header>
  );
};
