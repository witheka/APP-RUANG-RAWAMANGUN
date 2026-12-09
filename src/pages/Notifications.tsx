import React, { useState } from 'react';
import {
  BookOpen,
  CalendarClock,
  CheckCheck,
  FileWarning,
  Megaphone,
  Users,
} from 'lucide-react';
import { AppHeader } from '../components/AppHeader';
import { EmptyState } from '../components/EmptyState';
import { useApp } from '../context/AppContext';
import { NotificationCategory, NotificationItem } from '../types';

export const Notifications: React.FC = () => {
  const {
    notifications,
    unreadCount,
    markNotificationRead,
    markAllNotificationsRead,
    setActiveTab,
  } = useApp();

  const [filterMode, setFilterMode] = useState<'all' | 'unread'>('all');

  const visibleItems =
    filterMode === 'unread' ? notifications.filter((n) => !n.isRead) : notifications;

  const getCategoryIcon = (category: NotificationCategory) => {
    switch (category) {
      case 'pengumuman':
        return <Megaphone className="w-5 h-5" />;
      case 'tugas':
        return <FileWarning className="w-5 h-5" />;
      case 'materi':
        return <BookOpen className="w-5 h-5" />;
      case 'kelompok':
        return <Users className="w-5 h-5" />;
      case 'bimbingan':
        return <CalendarClock className="w-5 h-5" />;
    }
  };

  const handleNotificationClick = (item: NotificationItem) => {
    markNotificationRead(item.id);
    if (item.targetTab && item.targetTab !== 'notifikasi') {
      setActiveTab(item.targetTab);
    }
  };

  return (
    <div className="pb-24">
      <AppHeader
        variant="subpage"
        title="Notifikasi"
        onBack={() => setActiveTab('beranda')}
      />

      <main className="px-4 pt-3 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setFilterMode('all')}
              className={`min-h-[38px] px-3.5 rounded-full text-[12px] font-bold transition-colors ${
                filterMode === 'all'
                  ? 'bg-[#173F20] text-[#FFFDF5]'
                  : 'bg-[#FFFDF5] text-[#263326] border border-[#173F20]/10'
              }`}
            >
              Semua ({notifications.length})
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('unread')}
              className={`min-h-[38px] px-3.5 rounded-full text-[12px] font-bold transition-colors ${
                filterMode === 'unread'
                  ? 'bg-[#173F20] text-[#FFFDF5]'
                  : 'bg-[#FFFDF5] text-[#263326] border border-[#173F20]/10'
              }`}
            >
              Belum Dibaca ({unreadCount})
            </button>
          </div>

          <button
            type="button"
            onClick={markAllNotificationsRead}
            disabled={unreadCount === 0}
            className="min-h-[38px] px-3 rounded-xl text-[12px] font-bold text-[#477A35] hover:bg-[#FFFDF5] disabled:opacity-45 flex items-center gap-1 shrink-0 transition-colors"
          >
            <CheckCheck className="w-4 h-4" />
            Tandai Semua Dibaca
          </button>
        </div>

        <section aria-label="Daftar notifikasi" className="space-y-2.5">
          {visibleItems.length > 0 ? (
            visibleItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNotificationClick(item)}
                className={`w-full text-left rounded-[22px] p-4 border transition-all flex items-start gap-3.5 ${
                  item.isRead
                    ? 'bg-[#FBF7E9] border-[#173F20]/12 opacity-85'
                    : 'bg-[#FFFDF5] border-[#477A35]/45 soft-card-shadow'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${
                    item.isRead
                      ? 'bg-[#A8B98A]/35 text-[#263326]'
                      : 'bg-[#477A35] text-[#FFFDF5]'
                  }`}
                >
                  {getCategoryIcon(item.category)}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-[14px] font-extrabold text-[#173F20] truncate">
                      {item.title}
                    </h3>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="text-[11px] font-semibold text-[#477A35] tabular-nums">
                        {item.timeLabel}
                      </span>
                      {!item.isRead && (
                        <span
                          className="w-2 h-2 rounded-full bg-[#D64545]"
                          aria-label="Belum dibaca"
                        />
                      )}
                    </div>
                  </div>
                  <p className="text-[13px] text-[#263326] mt-1 leading-snug">{item.message}</p>
                </div>
              </button>
            ))
          ) : (
            <EmptyState
              title="Tidak ada notifikasi baru"
              description="Semua pembaruan kelas, tugas, materi, dan jadwal bimbingan sudah kamu baca."
              actionLabel="Lihat Semua Notifikasi"
              onAction={() => setFilterMode('all')}
            />
          )}
        </section>
      </main>
    </div>
  );
};
