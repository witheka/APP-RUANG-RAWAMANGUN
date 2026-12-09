import React, { useState } from 'react';
import {
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  FilePlus2,
  Megaphone,
  Pencil,
  Plus,
  Presentation,
  Trash2,
  Users,
} from 'lucide-react';
import { AppHeader } from '../components/AppHeader';
import { StudentAvatarIllustration } from '../components/Illustrations';
import { Modal } from '../components/Modal';
import { SearchBar } from '../components/SearchBar';
import { useApp } from '../context/AppContext';
import { AttendanceStatus, ClassStatusType, PresentationGroup } from '../types';

type KelolaSection =
  | null
  | 'jadwal'
  | 'presensi'
  | 'tugas'
  | 'presentasi'
  | 'pengumuman'
  | 'mahasiswa';

interface KelolaKelasProps {
  onBack: () => void;
}

export const KelolaKelas: React.FC<KelolaKelasProps> = ({ onBack }) => {
  const {
    userRole,
    courses,
    students,
    assignments,
    presentations,
    updateCourseSchedule,
    updateStudentAttendance,
    addAssignment,
    addPresentationGroup,
    updatePresentationGroup,
    addCourseAnnouncement,
    editCourseAnnouncement,
    deleteCourseAnnouncement,
  } = useApp();

  const [activeSection, setActiveSection] = useState<KelolaSection>(null);

  // Schedule form state
  const [schedCourseId, setSchedCourseId] = useState(courses[0]?.id || '');
  const [schedTime, setSchedTime] = useState(courses[0]?.time || '08.00 – 09.50');
  const [schedRoom, setSchedRoom] = useState(courses[0]?.room || 'R. 305');
  const [schedStatus, setSchedStatus] = useState<ClassStatusType>(courses[0]?.status || 'On Time');

  // Assignment form state
  const [taskTitle, setTaskTitle] = useState('');
  const [taskCourseId, setTaskCourseId] = useState(courses[0]?.id || '');
  const [taskDeadlineLabel, setTaskDeadlineLabel] = useState('Sen, 15 Des');
  const [taskDescription, setTaskDescription] = useState('');
  const [taskNotes, setTaskNotes] = useState('');

  // Presentation form state
  const [presGroupName, setPresGroupName] = useState(`Kel. ${presentations.length + 1}`);
  const [presTopic, setPresTopic] = useState('');
  const [presDate, setPresDate] = useState('Sen, 22 Des 2026');
  const [presMembers, setPresMembers] = useState('');

  // Announcement form state
  const [annCourseId, setAnnCourseId] = useState(courses[0]?.id || '');
  const [annTitle, setAnnTitle] = useState('');
  const [annContent, setAnnContent] = useState('');
  const [editingAnnId, setEditingAnnId] = useState<string | null>(null);

  // Student search
  const [studentQuery, setStudentQuery] = useState('');

  if (userRole !== 'pj') {
    return (
      <div className="pb-24">
        <AppHeader variant="subpage" title="Kelola Kelas" onBack={onBack} />
        <div className="p-5">
          <div className="bg-[#FFFDF5] rounded-[24px] p-6 text-center border border-[#173F20]/15 soft-card-shadow">
            <h2 className="text-[17px] font-bold text-[#173F20]">Akses Terbatas</h2>
            <p className="text-[13px] text-[#4C5C4A] mt-2 leading-relaxed">
              Halaman Kelola Kelas hanya tersedia untuk akun Penanggung Jawab (PJ) Mata Kuliah.
            </p>
            <button
              type="button"
              onClick={onBack}
              className="mt-4 min-h-[44px] px-5 rounded-2xl bg-[#173F20] text-[#FFFDF5] text-[13px] font-bold"
            >
              Kembali ke Beranda
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleSelectCourseForSchedule = (id: string) => {
    setSchedCourseId(id);
    const found = courses.find((c) => c.id === id);
    if (found) {
      setSchedTime(found.time);
      setSchedRoom(found.room);
      setSchedStatus(found.status);
    }
  };

  const handleSaveSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    updateCourseSchedule(schedCourseId, {
      time: schedTime.trim(),
      room: schedRoom.trim(),
      status: schedStatus,
    });
    setActiveSection(null);
  };

  const handleCreateAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;
    addAssignment({
      title: taskTitle.trim(),
      courseId: taskCourseId,
      deadlineLabel: taskDeadlineLabel.trim() || 'Segera',
      deadlineFull: `${taskDeadlineLabel.trim() || 'Desember 2026'} • 23.59 WIB`,
      description:
        taskDescription.trim() || 'Kerjakan tugas sesuai panduan perkuliahan yang dibagikan di kelas.',
      notes: taskNotes.trim(),
    });
    setTaskTitle('');
    setTaskDescription('');
    setTaskNotes('');
    setActiveSection(null);
  };

  const handleCreatePresentation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!presTopic.trim()) return;
    addPresentationGroup({
      groupName: presGroupName.trim() || `Kel. ${presentations.length + 1}`,
      courseName: 'Pengantar Komunikasi',
      topic: presTopic.trim(),
      dateLabel: presDate.trim(),
      members: presMembers
        ? presMembers.split(',').map((s) => s.trim()).filter(Boolean)
        : ['Mahasiswa Terdaftar'],
    });
    setPresGroupName(`Kel. ${presentations.length + 2}`);
    setPresTopic('');
    setPresMembers('');
  };

  const handleSaveAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle.trim() || !annContent.trim()) return;
    if (editingAnnId) {
      editCourseAnnouncement(annCourseId, editingAnnId, annTitle.trim(), annContent.trim());
      setEditingAnnId(null);
    } else {
      addCourseAnnouncement(annCourseId, annTitle.trim(), annContent.trim());
    }
    setAnnTitle('');
    setAnnContent('');
  };

  const menuCards: {
    id: Exclude<KelolaSection, null>;
    title: string;
    description: string;
    icon: React.ReactNode;
    accent: string;
  }[] = [
    {
      id: 'jadwal',
      title: 'Kelola Jadwal',
      description: 'Perbarui agenda, jam kuliah, status kelas, dan perubahan ruangan.',
      icon: <CalendarClock className="w-5 h-5" />,
      accent: 'bg-[#E2EAD3]',
    },
    {
      id: 'presensi',
      title: 'Rekap Presensi',
      description: 'Input kehadiran mahasiswa (Hadir, Izin, Sakit, Alpa) & cek persentase.',
      icon: <ClipboardCheck className="w-5 h-5" />,
      accent: 'bg-[#F5E99A]/70',
    },
    {
      id: 'tugas',
      title: 'Kelola Tugas',
      description: 'Tambah tugas baru, tentukan deadline, dan pantau pengumpulan kelas.',
      icon: <FilePlus2 className="w-5 h-5" />,
      accent: 'bg-[#E2EAD3]',
    },
    {
      id: 'presentasi',
      title: 'Giliran Presentasi',
      description: 'Tambah kelompok dan atur urutan serta tanggal presentasi.',
      icon: <Presentation className="w-5 h-5" />,
      accent: 'bg-[#F5E99A]/70',
    },
    {
      id: 'pengumuman',
      title: 'Pengumuman Kelas',
      description: 'Buat, sunting, atau hapus pengumuman untuk seluruh mahasiswa.',
      icon: <Megaphone className="w-5 h-5" />,
      accent: 'bg-[#E2EAD3]',
    },
    {
      id: 'mahasiswa',
      title: 'Daftar Mahasiswa',
      description: 'Lihat peserta kelas lengkap dengan NIM dan keaktifan.',
      icon: <Users className="w-5 h-5" />,
      accent: 'bg-[#F5E99A]/70',
    },
  ];

  const filteredStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(studentQuery.toLowerCase()) ||
      s.nim.includes(studentQuery.trim())
  );

  const selectedAnnCourse = courses.find((c) => c.id === annCourseId) || courses[0];

  return (
    <div className="pb-24">
      <AppHeader variant="subpage" title="Kelola Kelas" onBack={onBack} />

      <main className="px-4 pt-4 space-y-4">
        <div className="bg-[#173F20] text-[#FFFDF5] rounded-[24px] p-4 soft-card-shadow">
          <p className="text-[11px] font-semibold text-[#F5E99A]">Panel Administrasi PJ Mata Kuliah</p>
          <h2 className="text-[18px] font-extrabold mt-0.5">Kontrol Kelas Terpadu</h2>
          <p className="text-[12px] text-[#E6EED6] mt-1 leading-relaxed">
            Setiap pembaruan jadwal, tugas, presensi, atau pengumuman akan langsung tersinkron ke
            Beranda dan Notifikasi mahasiswa.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {menuCards.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => setActiveSection(card.id)}
              className="w-full text-left bg-[#FFFDF5] rounded-[22px] p-4 border border-[#173F20]/10 soft-card-shadow hover:border-[#477A35]/40 active:scale-[0.99] transition-all flex items-center gap-3.5"
            >
              <div
                className={`w-11 h-11 rounded-2xl ${card.accent} text-[#173F20] flex items-center justify-center shrink-0`}
              >
                {card.icon}
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-[15px] font-bold text-[#173F20]">{card.title}</h3>
                <p className="text-[12px] text-[#4C5C4A] mt-0.5 leading-snug">
                  {card.description}
                </p>
              </div>
              <span className="text-[12px] font-bold text-[#477A35] shrink-0">Kelola →</span>
            </button>
          ))}
        </div>
      </main>

      {/* Modal 1: Kelola Jadwal */}
      <Modal
        open={activeSection === 'jadwal'}
        onClose={() => setActiveSection(null)}
        title="Kelola Jadwal Kelas"
      >
        <form onSubmit={handleSaveSchedule} className="space-y-3.5">
          <div>
            <label className="block text-[12px] font-bold text-[#173F20] mb-1">
              Pilih Mata Kuliah
            </label>
            <select
              value={schedCourseId}
              onChange={(e) => handleSelectCourseForSchedule(e.target.value)}
              className="w-full h-11 px-3 rounded-2xl bg-[#FFFDF5] border border-[#173F20]/15 text-[14px] text-[#173F20]"
            >
              {courses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.dayLabel} — {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-[12px] font-bold text-[#173F20] mb-1">Waktu</label>
              <input
                type="text"
                value={schedTime}
                onChange={(e) => setSchedTime(e.target.value)}
                className="w-full h-11 px-3 rounded-2xl bg-[#FFFDF5] border border-[#173F20]/15 text-[13px]"
                required
              />
            </div>
            <div>
              <label className="block text-[12px] font-bold text-[#173F20] mb-1">Ruangan</label>
              <input
                type="text"
                value={schedRoom}
                onChange={(e) => setSchedRoom(e.target.value)}
                className="w-full h-11 px-3 rounded-2xl bg-[#FFFDF5] border border-[#173F20]/15 text-[13px]"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-[12px] font-bold text-[#173F20] mb-1">Status Kelas</label>
            <div className="grid grid-cols-2 gap-2">
              {(['On Time', 'Pindah Ruang', 'Daring', 'Reschedule'] as ClassStatusType[]).map(
                (st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setSchedStatus(st)}
                    className={`min-h-[42px] rounded-xl text-[12px] font-bold border transition-colors ${
                      schedStatus === st
                        ? 'bg-[#173F20] text-[#FFFDF5] border-[#173F20]'
                        : 'bg-[#FFFDF5] text-[#263326] border-[#173F20]/12'
                    }`}
                  >
                    {st}
                  </button>
                )
              )}
            </div>
          </div>

          <button
            type="submit"
            className="w-full min-h-[46px] rounded-2xl bg-[#173F20] text-[#FFFDF5] font-bold text-[14px]"
          >
            Simpan Perubahan Jadwal
          </button>
        </form>
      </Modal>

      {/* Modal 2: Rekap Presensi */}
      <Modal
        open={activeSection === 'presensi'}
        onClose={() => setActiveSection(null)}
        title="Input & Rekap Presensi"
      >
        <div className="space-y-3">
          <p className="text-[12px] text-[#4C5C4A]">
            Ketuk status kehadiran untuk memperbarui persentase mahasiswa secara langsung.
          </p>
          {students.map((stu) => (
            <div
              key={stu.id}
              className="bg-[#FFFDF5] rounded-2xl p-3.5 border border-[#173F20]/10 space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-[14px] font-bold text-[#173F20]">{stu.name}</p>
                  <p className="text-[11px] text-[#556653] tabular-nums">NIM {stu.nim}</p>
                </div>
                <span className="text-[14px] font-extrabold text-[#477A35] tabular-nums">
                  {stu.attendanceRate}%
                </span>
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {(['Hadir', 'Izin', 'Sakit', 'Alpa'] as AttendanceStatus[]).map((status) => {
                  const active = stu.attendanceStatus === status;
                  return (
                    <button
                      key={status}
                      type="button"
                      onClick={() => updateStudentAttendance(stu.id, status)}
                      className={`min-h-[36px] rounded-xl text-[11px] font-bold transition-colors ${
                        active
                          ? 'bg-[#173F20] text-[#FFFDF5]'
                          : 'bg-[#FBF7E9] text-[#263326] border border-[#173F20]/10'
                      }`}
                    >
                      {status}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </Modal>

      {/* Modal 3: Kelola Tugas */}
      <Modal
        open={activeSection === 'tugas'}
        onClose={() => setActiveSection(null)}
        title="Kelola Tugas Kelas"
      >
        <form onSubmit={handleCreateAssignment} className="space-y-3">
          <div>
            <label className="block text-[12px] font-bold text-[#173F20] mb-1">
              Tambah Tugas Baru
            </label>
            <input
              type="text"
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              placeholder="Contoh: Analisis Kampanye Digital"
              className="w-full h-11 px-3.5 rounded-2xl bg-[#FFFDF5] border border-[#173F20]/15 text-[13px]"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-[12px] font-bold text-[#173F20] mb-1">Mata Kuliah</label>
              <select
                value={taskCourseId}
                onChange={(e) => setTaskCourseId(e.target.value)}
                className="w-full h-11 px-3 rounded-2xl bg-[#FFFDF5] border border-[#173F20]/15 text-[13px]"
              >
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[12px] font-bold text-[#173F20] mb-1">Deadline</label>
              <input
                type="text"
                value={taskDeadlineLabel}
                onChange={(e) => setTaskDeadlineLabel(e.target.value)}
                placeholder="Sen, 15 Des"
                className="w-full h-11 px-3 rounded-2xl bg-[#FFFDF5] border border-[#173F20]/15 text-[13px]"
                required
              />
            </div>
          </div>
          <div>
            <label className="block text-[12px] font-bold text-[#173F20] mb-1">
              Deskripsi Tugas
            </label>
            <textarea
              rows={2}
              value={taskDescription}
              onChange={(e) => setTaskDescription(e.target.value)}
              placeholder="Instruksi singkat pengerjaan tugas..."
              className="w-full p-3 rounded-2xl bg-[#FFFDF5] border border-[#173F20]/15 text-[13px]"
            />
          </div>
          <div>
            <label className="block text-[12px] font-bold text-[#173F20] mb-1">
              Catatan Format Pengumpulan
            </label>
            <input
              type="text"
              value={taskNotes}
              onChange={(e) => setTaskNotes(e.target.value)}
              placeholder="Contoh: Format PDF, maksimal 5 halaman"
              className="w-full h-11 px-3.5 rounded-2xl bg-[#FFFDF5] border border-[#173F20]/15 text-[13px]"
            />
          </div>
          <button
            type="submit"
            className="w-full min-h-[46px] rounded-2xl bg-[#173F20] text-[#FFFDF5] font-bold text-[14px] flex items-center justify-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            Publikasikan Tugas
          </button>
        </form>

        <div className="pt-2 border-t border-[#173F20]/10 space-y-2">
          <h3 className="text-[13px] font-bold text-[#173F20]">Rekap Pengumpulan Tugas</h3>
          {assignments.map((task) => (
            <div
              key={task.id}
              className="bg-[#FFFDF5] rounded-2xl p-3.5 border border-[#173F20]/10 flex items-center justify-between gap-2"
            >
              <div className="min-w-0">
                <p className="text-[13px] font-bold text-[#173F20] truncate">{task.title}</p>
                <p className="text-[11px] text-[#556653]">
                  {task.courseName} • {task.deadlineLabel}
                </p>
              </div>
              <span className="text-[12px] font-bold text-[#477A35] tabular-nums shrink-0">
                {task.submittedCount}/{task.totalStudents}
              </span>
            </div>
          ))}
        </div>
      </Modal>

      {/* Modal 4: Giliran Presentasi */}
      <Modal
        open={activeSection === 'presentasi'}
        onClose={() => setActiveSection(null)}
        title="Kelola Giliran Presentasi"
      >
        <div className="space-y-4">
          <div className="space-y-2">
            {presentations.map((group) => (
              <div
                key={group.id}
                className="bg-[#FFFDF5] rounded-2xl p-3.5 border border-[#173F20]/10 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13px] font-bold text-[#173F20]">
                    #{group.order} • {group.groupName}
                  </span>
                  <select
                    value={group.status}
                    onChange={(e) =>
                      updatePresentationGroup(group.id, {
                        status: e.target.value as PresentationGroup['status'],
                      })
                    }
                    className="h-8 px-2 rounded-xl bg-[#FBF7E9] border border-[#173F20]/15 text-[11px] font-bold text-[#173F20]"
                  >
                    <option value="Selesai">Selesai</option>
                    <option value="Berikutnya">Berikutnya</option>
                    <option value="Terjadwal">Terjadwal</option>
                  </select>
                </div>
                <p className="text-[13px] font-semibold text-[#263326]">{group.topic}</p>
                <p className="text-[11px] text-[#556653]">
                  {group.dateLabel} • Anggota: {group.members.join(', ')}
                </p>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleCreatePresentation}
            className="bg-[#E2EAD3] rounded-2xl p-3.5 space-y-2.5"
          >
            <h3 className="text-[13px] font-bold text-[#173F20]">Tambah Kelompok Baru</h3>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={presGroupName}
                onChange={(e) => setPresGroupName(e.target.value)}
                placeholder="Nama Kelompok"
                className="h-10 px-3 rounded-xl bg-[#FFFDF5] text-[13px]"
                required
              />
              <input
                type="text"
                value={presDate}
                onChange={(e) => setPresDate(e.target.value)}
                placeholder="Tanggal"
                className="h-10 px-3 rounded-xl bg-[#FFFDF5] text-[13px]"
                required
              />
            </div>
            <input
              type="text"
              value={presTopic}
              onChange={(e) => setPresTopic(e.target.value)}
              placeholder="Topik presentasi"
              className="w-full h-10 px-3 rounded-xl bg-[#FFFDF5] text-[13px]"
              required
            />
            <input
              type="text"
              value={presMembers}
              onChange={(e) => setPresMembers(e.target.value)}
              placeholder="Anggota (pisahkan dengan koma)"
              className="w-full h-10 px-3 rounded-xl bg-[#FFFDF5] text-[13px]"
            />
            <button
              type="submit"
              className="w-full min-h-[42px] rounded-xl bg-[#173F20] text-[#FFFDF5] text-[13px] font-bold"
            >
              Simpan Kelompok Presentasi
            </button>
          </form>
        </div>
      </Modal>

      {/* Modal 5: Pengumuman Kelas */}
      <Modal
        open={activeSection === 'pengumuman'}
        onClose={() => setActiveSection(null)}
        title="Pengumuman Kelas"
      >
        <div className="space-y-4">
          <form onSubmit={handleSaveAnnouncement} className="space-y-2.5">
            <select
              value={annCourseId}
              onChange={(e) => setAnnCourseId(e.target.value)}
              className="w-full h-11 px-3 rounded-2xl bg-[#FFFDF5] border border-[#173F20]/15 text-[13px]"
            >
              {courses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            <input
              type="text"
              value={annTitle}
              onChange={(e) => setAnnTitle(e.target.value)}
              placeholder="Judul pengumuman"
              className="w-full h-11 px-3.5 rounded-2xl bg-[#FFFDF5] border border-[#173F20]/15 text-[13px]"
              required
            />
            <textarea
              rows={2}
              value={annContent}
              onChange={(e) => setAnnContent(e.target.value)}
              placeholder="Tulis informasi untuk mahasiswa kelas..."
              className="w-full p-3 rounded-2xl bg-[#FFFDF5] border border-[#173F20]/15 text-[13px]"
              required
            />
            <button
              type="submit"
              className="w-full min-h-[44px] rounded-2xl bg-[#173F20] text-[#FFFDF5] text-[13px] font-bold"
            >
              {editingAnnId ? 'Simpan Edit Pengumuman' : 'Kirim Pengumuman ke Kelas'}
            </button>
          </form>

          <div className="space-y-2">
            <h3 className="text-[13px] font-bold text-[#173F20]">
              Daftar Pengumuman ({selectedAnnCourse?.name})
            </h3>
            {selectedAnnCourse?.announcements.length ? (
              selectedAnnCourse.announcements.map((ann) => (
                <div
                  key={ann.id}
                  className="bg-[#FFFDF5] rounded-2xl p-3.5 border border-[#173F20]/10 space-y-1.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-[13px] font-bold text-[#173F20]">{ann.title}</p>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingAnnId(ann.id);
                          setAnnTitle(ann.title);
                          setAnnContent(ann.content);
                        }}
                        className="p-1.5 rounded-lg hover:bg-[#FBF7E9] text-[#477A35]"
                        aria-label="Edit pengumuman"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteCourseAnnouncement(selectedAnnCourse.id, ann.id)}
                        className="p-1.5 rounded-lg hover:bg-[#FBF7E9] text-[#C44536]"
                        aria-label="Hapus pengumuman"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <p className="text-[12px] text-[#263326]">{ann.content}</p>
                  <p className="text-[11px] text-[#556653]">{ann.date}</p>
                </div>
              ))
            ) : (
              <p className="text-[12px] text-[#556653]">Belum ada pengumuman di kelas ini.</p>
            )}
          </div>
        </div>
      </Modal>

      {/* Modal 6: Daftar Mahasiswa */}
      <Modal
        open={activeSection === 'mahasiswa'}
        onClose={() => setActiveSection(null)}
        title="Daftar Peserta Kelas"
      >
        <div className="space-y-3">
          <SearchBar
            value={studentQuery}
            onChange={setStudentQuery}
            placeholder="Cari nama atau NIM mahasiswa..."
          />
          <div className="space-y-2">
            {filteredStudents.map((stu) => (
              <div
                key={stu.id}
                className="bg-[#FFFDF5] rounded-2xl p-3 border border-[#173F20]/10 flex items-center gap-3"
              >
                <StudentAvatarIllustration seed={stu.seed} className="w-11 h-11 shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="text-[14px] font-bold text-[#173F20] truncate">{stu.name}</p>
                  <p className="text-[12px] text-[#4C5C4A] tabular-nums">NIM {stu.nim}</p>
                </div>
                <div className="text-right shrink-0">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#477A35]">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {stu.attendanceRate}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Modal>
    </div>
  );
};
