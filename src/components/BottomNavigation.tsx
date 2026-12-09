import React from 'react';
import { Bell, BookOpen, Home, UserRound, Users } from 'lucide-react';
import { MainTab } from '../types';
import { NotificationBadge } from './NotificationBadge';

interface BottomNavigationProps {
  activeTab: MainTab;
  onSelectTab: (tab: MainTab) => void;
  unreadCount: number;
}

const NAV_ITEMS: { id: MainTab; label: string; icon: React.ComponentType<{ className?: string; strokeWidth?: number }> }[] = [
  { id: 'beranda', label: 'Beranda', icon: Home },
  { id: 'materi', label: 'Materi', icon: BookOpen },
  { id: 'grup', label: 'Grup', icon: Users },
  { id: 'notifikasi', label: 'Notifikasi', icon: Bell },
  { id: 'profil', label: 'Profil', icon: UserRound },
];

export const BottomNavigation: React.FC<BottomNavigationProps> = ({
  activeTab,
  onSelectTab,
  unreadCount,
}) => {
  return (
    <nav
      aria-label="Navigasi utama"
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-40 bg-[#FFFDF5]/95 backdrop-blur-md border-t border-[#173F20]/10 px-1 pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-5 h-16 items-center">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`relative flex flex-col items-center justify-center min-h-[48px] gap-1 transition-colors focus-visible:outline-2 focus-visible:outline-[#173F20] rounded-xl ${
                isActive ? 'text-[#173F20]' : 'text-[#6D7D6B] hover:text-[#477A35]'
              }`}
              aria-current={isActive ? 'page' : undefined}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute top-0.5 w-6 h-1 rounded-full bg-[#173F20]"
                />
              )}
              <div className="relative">
                <Icon className="w-[21px] h-[21px]" strokeWidth={isActive ? 2.4 : 1.9} />
                {item.id === 'notifikasi' && unreadCount > 0 && (
                  <NotificationBadge count={unreadCount} className="absolute -top-1.5 -right-2.5" />
                )}
              </div>
              <span
                className={`text-[11px] leading-none whitespace-nowrap ${
                  isActive ? 'font-bold text-[#173F20]' : 'font-medium'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
