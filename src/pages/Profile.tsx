import React, { useState } from 'react';
import {
  Bookmark,
  BookOpen,
  CalendarClock,
  ChevronRight,
  HelpCircle,
  Pencil,
  RotateCcw,
  Settings,
  ShieldCheck,
  UserRound,
  Users,
} from 'lucide-react';
import { AppHeader } from '../components/AppHeader';
import { StudentAvatarIllustration } from '../components/Illustrations';
import { Modal } from '../components/Modal';
import { useApp } from '../context/AppContext';

type ProfileMenuKey =
  | null
  | 'pribadi'
  | 'matkul'
  | 'tersimpan'
  | 'kelompok'
  | 'konsultasi'
  | 'pengaturan'
  | 'bantuan'
  | 'edit';

export const Profile: React.FC = () => {
  const {
    userProfile,
    userRole,
    courses,
    materials,
    savedMaterialIds,
    groupCandidates,
    invitedCandidateIds,
    consultations,
    switchRole,
    updateProfile,
    toggleSaveMaterial,
    setActiveTab,
    resetDemoData,
  } = useApp();

  const [activeModal, setActiveModal] = useState<ProfileMenuKey>(null);

  // Edit profile state
  const [editName, setEditName] = useState(userProfile.name);
  const [editNim, setEditNim] = useState(userProfile.nim);
  const [editProdi, setEditProdi] = useState(userProfile.prodi);
  const [editSemester, setEditSemester] = useState(userProfile.semester);

  const [notifClassEnabled, setNotifClassEnabled] = useState(true);
  const [notifTaskEnabled, setNotifTaskEnabled] = useState(true);

  const savedMaterials = materials.filter((m) => savedMaterialIds.includes(m.id));
  const invitedMembers = groupCandidates.filter((c) => invitedCandidateIds.includes(c.id));

  const openEditModal = () => {
    setEditName(userProfile.name);
    setEditNim(userProfile.nim);
    setEditProdi(userProfile.prodi);
    setEditSemester(userProfile.semester);
    setActiveModal('edit');
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: editName.trim() || userProfile.name,
      nim: editNim.trim() || userProfile.nim,
      prodi: editProdi.trim() || userProfile.prodi,
      semester: editSemester.trim() || userProfile.semester,
    });
    setActiveModal(null);
  };

  const menuItems: {
    id: Exclude<ProfileMenuKey, null | 'edit'>;
    label: string;
    subtitle: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'pribadi',
      label: 'Informasi Pribadi',
      subtitle: `NIM ${userProfile.nim} • ${userProfile.semester}`,
      icon: <UserRound className="w-5 h-5" />,
    },
    {
      id: 'matkul',
      label: 'Mata Kuliah Saya',
      subtitle: `${courses.length} mata kuliah semester ini`,
      icon: <BookOpen className="w-5 h-5" />,
    },
    {
      id: 'tersimpan',
      label: 'Materi Tersimpan',
      subtitle: `${savedMaterials.length} catatan & flashcard`,
      icon: <Bookmark className="w-5 h-5" />,
    },
    {
      id: 'kelompok',
      label: 'Kelompok Belajar Saya',
      subtitle: `${invitedMembers.length} anggota terhubung`,
      icon: <Users className="w-5 h-5" />,
    },
    {
      id: 'konsultasi',
      label: 'Riwayat Konsultasi',
      subtitle: `${consultations.length} agenda bimbingan`,
      icon: <CalendarClock className="w-5 h-5" />,
    },
    {
      id: 'pengaturan',
      label: 'Pengaturan',
      subtitle: 'Preferensi notifikasi & akun demo',
      icon: <Settings className="w-5 h-5" />,
    },
    {
      id: 'bantuan',
      label: 'Bantuan',
      subtitle: 'Panduan penggunaan Ruang Rawamangun',
      icon: <HelpCircle className="w-5 h-5" />,
    },
  ];

  return (
    <div className="pb-24">
      <AppHeader
        variant="subpage"
        title="Profil"
        onBack={() => setActiveTab('beranda')}
        rightAction={
          <button
            type="button"
            onClick={() => setActiveModal('pengaturan')}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-[#173F20] hover:bg-[#173F20]/8"
            aria-label="Pengaturan akun"
          >
            <Settings className="w-5 h-5" strokeWidth={2.1} />
          </button>
        }
      />

      <main className="px-4 pt-3 space-y-4">
        {/* Profile Card */}
        <section className="bg-[#FFFDF5] rounded-[24px] p-5 border border-[#173F20]/10 soft-card-shadow">
          <div className="flex items-center gap-4">
            <StudentAvatarIllustration seed={0} className="w-16 h-16 shrink-0" />
            <div className="min-w-0 flex-1">
              <h2 className="text-[18px] font-extrabold text-[#173F20] truncate">
                {userProfile.name}
              </h2>
              <p className="text-[12px] font-bold text-[#477A35] tabular-nums">
                NIM {userProfile.nim}
              </p>
              <p className="text-[13px] text-[#263326] leading-snug mt-0.5">
                {userProfile.prodi}
              </p>
              <p className="text-[12px] text-[#556653] mt-0.5">{userProfile.university}</p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={openEditModal}
              className="min-h-[42px] rounded-2xl bg-[#173F20] text-[#FFFDF5] text-[13px] font-bold flex items-center justify-center gap-1.5"
            >
              <Pencil className="w-3.5 h-3.5" />
              Edit Profil
            </button>
            <button
              type="button"
              onClick={() => setActiveModal('pengaturan')}
              className="min-h-[42px] rounded-2xl bg-[#F5E99A] text-[#173F20] text-[13px] font-bold flex items-center justify-center gap-1.5"
            >
              <Settings className="w-3.5 h-3.5" />
              Pengaturan Akun
            </button>
          </div>
        </section>

        {/* Role Switcher Card ("One Dashboard, Different Access") */}
        <section className="bg-[#A8B98A] rounded-[22px] p-4 border border-[#173F20]/15 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#173F20]" />
              <h3 className="text-[13px] font-extrabold text-[#173F20]">Mode Akses Akun</h3>
            </div>
            <span className="text-[11px] font-bold text-[#173F20] bg-[#F5E99A] px-2.5 py-0.5 rounded-full">
              {userRole === 'pj' ? 'PJ Mata Kuliah' : 'Mahasiswa'}
            </span>
          </div>
          <p className="text-[12px] font-medium text-[#263326] leading-snug">
            Coba tampilan dashboard Mahasiswa reguler atau PJ Mata Kuliah (mendapat akses card
            Fitur Khusus PJ di Beranda).
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => switchRole('mahasiswa')}
              className={`min-h-[40px] rounded-xl text-[12px] font-bold transition-colors ${
                userRole === 'mahasiswa'
                  ? 'bg-[#173F20] text-[#FFFDF5]'
                  : 'bg-[#FFFDF5] text-[#173F20]'
              }`}
            >
              Akun Mahasiswa
            </button>
            <button
              type="button"
              onClick={() => switchRole('pj')}
              className={`min-h-[40px] rounded-xl text-[12px] font-bold transition-colors ${
                userRole === 'pj'
                  ? 'bg-[#173F20] text-[#FFFDF5]'
                  : 'bg-[#FFFDF5] text-[#173F20]'
              }`}
            >
              Akun PJ Mata Kuliah
            </button>
          </div>
        </section>

        {/* Menu List */}
        <section className="bg-[#FFFDF5] rounded-[24px] border border-[#173F20]/10 soft-card-shadow divide-y divide-[#173F20]/8 overflow-hidden">
          {menuItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveModal(item.id)}
              className="w-full text-left px-4 py-3.5 hover:bg-[#FBF7E9] active:bg-[#F3EEDB] transition-colors flex items-center gap-3.5"
            >
              <div className="w-10 h-10 rounded-2xl bg-[#A8B98A]/55 text-[#173F20] flex items-center justify-center shrink-0">
                {item.icon}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[14px] font-bold text-[#173F20]">{item.label}</p>
                <p className="text-[12px] text-[#263326]/80 truncate">{item.subtitle}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-[#173F20] shrink-0" />
            </button>
          ))}
        </section>
      </main>

      {/* Modal Edit Profil */}
      <Modal
        open={activeModal === 'edit'}
        onClose={() => setActiveModal(null)}
        title="Edit Profil Mahasiswa"
      >
        <form onSubmit={handleSaveProfile} className="space-y-3">
          <div>
            <label className="block text-[12px] font-bold text-[#173F20] mb-1">Nama Lengkap</label>
            <input
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="w-full h-11 px-3.5 rounded-2xl bg-[#FFFDF5] border border-[#173F20]/15 text-[13px]"
              required
            />
          </div>
          <div>
            <label className="block text-[12px] font-bold text-[#173F20] mb-1">NIM</label>
            <input
              type="text"
              value={editNim}
              onChange={(e) => setEditNim(e.target.value)}
              className="w-full h-11 px-3.5 rounded-2xl bg-[#FFFDF5] border border-[#173F20]/15 text-[13px]"
              required
            />
          </div>
          <div>
            <label className="block text-[12px] font-bold text-[#173F20] mb-1">
              Program Studi
            </label>
            <input
              type="text"
              value={editProdi}
              onChange={(e) => setEditProdi(e.target.value)}
              className="w-full h-11 px-3.5 rounded-2xl bg-[#FFFDF5] border border-[#173F20]/15 text-[13px]"
              required
            />
          </div>
          <div>
            <label className="block text-[12px] font-bold text-[#173F20] mb-1">Semester</label>
            <input
              type="text"
              value={editSemester}
              onChange={(e) => setEditSemester(e.target.value)}
              className="w-full h-11 px-3.5 rounded-2xl bg-[#FFFDF5] border border-[#173F20]/15 text-[13px]"
            />
          </div>
          <button
            type="submit"
            className="w-full min-h-[46px] rounded-2xl bg-[#173F20] text-[#FFFDF5] font-bold text-[14px]"
          >
            Simpan Perubahan
          </button>
        </form>
      </Modal>

      {/* Modal Informasi Pribadi */}
      <Modal
        open={activeModal === 'pribadi'}
        onClose={() => setActiveModal(null)}
        title="Informasi Pribadi"
      >
        <div className="bg-[#FFFDF5] rounded-2xl p-4 border border-[#173F20]/10 space-y-2.5 text-[13px]">
          <div>
            <p className="text-[11px] font-semibold text-[#556653]">Nama Lengkap</p>
            <p className="font-bold text-[#173F20]">{userProfile.name}</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold text-[#556653]">Nomor Induk Mahasiswa</p>
            <p className="font-bold text-[#173F20] tabular-nums">{userProfile.nim}</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold text-[#556653]">Email Akademik</p>
            <p className="font-bold text-[#173F20]">{userProfile.email}</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold text-[#556653]">Program Studi</p>
            <p className="font-bold text-[#173F20]">{userProfile.prodi}</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold text-[#556653]">Dosen Pembimbing Akademik</p>
            <p className="font-bold text-[#173F20]">{userProfile.dosenPA}</p>
          </div>
        </div>
      </Modal>

      {/* Modal Mata Kuliah Saya */}
      <Modal
        open={activeModal === 'matkul'}
        onClose={() => setActiveModal(null)}
        title="Mata Kuliah Saya"
      >
        <div className="space-y-2.5">
          {courses.map((c) => (
            <div
              key={c.id}
              className="bg-[#FFFDF5] rounded-2xl p-3.5 border border-[#173F20]/10 space-y-1"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-[#477A35]">
                  {c.code} • {c.sks} SKS
                </span>
                <span className="text-[11px] font-semibold text-[#173F20]">{c.room}</span>
              </div>
              <p className="text-[14px] font-bold text-[#173F20]">{c.name}</p>
              <p className="text-[12px] text-[#4C5C4A]">
                {c.dayLabel}, {c.time} • {c.lecturer}
              </p>
            </div>
          ))}
        </div>
      </Modal>

      {/* Modal Materi Tersimpan */}
      <Modal
        open={activeModal === 'tersimpan'}
        onClose={() => setActiveModal(null)}
        title="Materi Tersimpan"
      >
        {savedMaterials.length > 0 ? (
          <div className="space-y-2.5">
            {savedMaterials.map((mat) => (
              <div
                key={mat.id}
                className="bg-[#FFFDF5] rounded-2xl p-3.5 border border-[#173F20]/10 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold text-[#477A35]">{mat.courseName}</p>
                  <p className="text-[14px] font-bold text-[#173F20] truncate">{mat.title}</p>
                  <p className="text-[11px] text-[#556653]">oleh {mat.uploader}</p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleSaveMaterial(mat.id)}
                  className="px-3 py-1.5 rounded-xl bg-[#FBF7E9] text-[#C44536] text-[11px] font-bold shrink-0"
                >
                  Hapus
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-[13px] text-[#556653] text-center py-4">
            Belum ada materi yang disimpan. Buka halaman Materi untuk menyimpan catatan.
          </p>
        )}
      </Modal>

      {/* Modal Kelompok Belajar Saya */}
      <Modal
        open={activeModal === 'kelompok'}
        onClose={() => setActiveModal(null)}
        title="Kelompok Belajar Saya"
      >
        <div className="space-y-2.5">
          {invitedMembers.length > 0 ? (
            invitedMembers.map((m) => (
              <div
                key={m.id}
                className="bg-[#FFFDF5] rounded-2xl p-3.5 border border-[#173F20]/10 flex items-center gap-3"
              >
                <StudentAvatarIllustration seed={m.seed} className="w-11 h-11 shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="text-[14px] font-bold text-[#173F20] truncate">{m.name}</p>
                  <p className="text-[12px] text-[#477A35] font-medium">{m.roleSkill}</p>
                  <p className="text-[11px] text-[#556653] truncate">
                    {m.freeSchedules.join(', ')}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-[13px] text-[#556653] text-center py-4">
              Belum ada anggota kelompok yang diundang. Gunakan menu Grup untuk mencari teman!
            </p>
          )}
        </div>
      </Modal>

      {/* Modal Riwayat Konsultasi */}
      <Modal
        open={activeModal === 'konsultasi'}
        onClose={() => setActiveModal(null)}
        title="Riwayat Konsultasi"
      >
        <div className="space-y-2.5">
          {consultations.map((c) => (
            <div
              key={c.id}
              className="bg-[#FFFDF5] rounded-2xl p-3.5 border border-[#173F20]/10 space-y-1"
            >
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-bold text-[#477A35]">{c.lecturerName}</span>
                <span className="text-[11px] font-bold text-[#173F20]">{c.status}</span>
              </div>
              <p className="text-[14px] font-bold text-[#173F20]">{c.topic}</p>
              <p className="text-[12px] text-[#4C5C4A] tabular-nums">
                {c.dateLabel} • {c.timeSlot}
              </p>
            </div>
          ))}
        </div>
      </Modal>

      {/* Modal Pengaturan */}
      <Modal
        open={activeModal === 'pengaturan'}
        onClose={() => setActiveModal(null)}
        title="Pengaturan Aplikasi"
      >
        <div className="space-y-3">
          <div className="bg-[#FFFDF5] rounded-2xl p-4 border border-[#173F20]/10 space-y-3">
            <label className="flex items-center justify-between gap-3 cursor-pointer">
              <span className="text-[13px] font-semibold text-[#173F20]">
                Pengingat Jadwal & Pengumuman Kelas
              </span>
              <input
                type="checkbox"
                checked={notifClassEnabled}
                onChange={(e) => setNotifClassEnabled(e.target.checked)}
                className="w-5 h-5 accent-[#173F20]"
              />
            </label>
            <label className="flex items-center justify-between gap-3 cursor-pointer">
              <span className="text-[13px] font-semibold text-[#173F20]">
                Pengingat Deadline Tugas
              </span>
              <input
                type="checkbox"
                checked={notifTaskEnabled}
                onChange={(e) => setNotifTaskEnabled(e.target.checked)}
                className="w-5 h-5 accent-[#173F20]"
              />
            </label>
          </div>

          <button
            type="button"
            onClick={() => {
              resetDemoData();
              setActiveModal(null);
            }}
            className="w-full min-h-[44px] rounded-2xl bg-[#F5E99A] text-[#173F20] text-[13px] font-bold flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            Reset Data Simulasi Awal
          </button>
        </div>
      </Modal>

      {/* Modal Bantuan */}
      <Modal
        open={activeModal === 'bantuan'}
        onClose={() => setActiveModal(null)}
        title="Bantuan Ruang Rawamangun"
      >
        <div className="space-y-3 text-[13px] text-[#263326] leading-relaxed">
          <div className="bg-[#FFFDF5] rounded-2xl p-4 border border-[#173F20]/10">
            <p className="font-bold text-[#173F20]">Apa itu Ruang Rawamangun?</p>
            <p className="mt-1">
              Ruang Rawamangun adalah platform akademik mahasiswa Universitas Negeri Jakarta untuk
              memantau jadwal kelas, mengakses catatan kuliah, mencari kelompok belajar, dan
              menjadwalkan bimbingan dosen.
            </p>
          </div>
          <div className="bg-[#FFFDF5] rounded-2xl p-4 border border-[#173F20]/10">
            <p className="font-bold text-[#173F20]">Bagaimana cara mencoba akun PJ Mata Kuliah?</p>
            <p className="mt-1">
              Pilih tombol "Akun PJ Mata Kuliah" pada bagian Mode Akses Akun di halaman Profil, lalu
              buka halaman Beranda untuk mengakses kartu Fitur Khusus PJ.
            </p>
          </div>
        </div>
      </Modal>
    </div>
  );
};
