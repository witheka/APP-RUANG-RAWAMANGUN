import React, { useState } from 'react';
import { BottomNavigation } from './components/BottomNavigation';
import { ToastNotification } from './components/ToastNotification';
import { AppProvider, useApp } from './context/AppContext';
import { Groups } from './pages/Groups';
import { Home } from './pages/Home';
import { KelolaKelas } from './pages/KelolaKelas';
import { Materials } from './pages/Materials';
import { Notifications } from './pages/Notifications';
import { Profile } from './pages/Profile';

const AppShell: React.FC = () => {
  const { activeTab, setActiveTab, unreadCount, toast } = useApp();
  const [showKelolaKelas, setShowKelolaKelas] = useState(false);

  const handleSelectTab = (tab: typeof activeTab) => {
    setShowKelolaKelas(false);
    setActiveTab(tab);
  };

  return (
    <div className="min-h-dvh w-full flex justify-center bg-[#EDE7D6]">
      <div className="w-full max-w-[430px] min-h-dvh bg-[#FBF7E9] text-[#263326] relative flex flex-col sm:shadow-[0_10px_40px_rgba(23,63,32,0.12)] sm:border-x sm:border-[#173F20]/10">
        <div className="flex-1">
          {showKelolaKelas && activeTab === 'beranda' ? (
            <KelolaKelas onBack={() => setShowKelolaKelas(false)} />
          ) : (
            <>
              {activeTab === 'beranda' && (
                <Home onOpenKelolaKelas={() => setShowKelolaKelas(true)} />
              )}
              {activeTab === 'materi' && <Materials />}
              {activeTab === 'grup' && <Groups />}
              {activeTab === 'notifikasi' && <Notifications />}
              {activeTab === 'profil' && <Profile />}
            </>
          )}
        </div>

        <BottomNavigation
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          unreadCount={unreadCount}
        />

        {toast && <ToastNotification message={toast.message} type={toast.type} />}
      </div>
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
