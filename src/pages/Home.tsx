import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Clock,
  MapPin,
  Presentation,
  UserCheck,
  Users,
} from 'lucide-react';
import { AcademicCard } from '../components/AcademicCard';
import { AppHeader } from '../components/AppHeader';
import { AssignmentCard } from '../components/AssignmentCard';
import { CalendarCard } from '../components/CalendarCard';
import { CourseStatusCard } from '../components/CourseStatusCard';
import { HeroBanner } from '../components/HeroBanner';
import { Modal } from '../components/Modal';
import { useApp } from '../context/AppContext';
import { AssignmentItem, AssignmentStatus, CourseItem } from '../types';

interface HomeProps {
  onOpenKelolaKelas: () => void;
}

export const Home: React.FC<HomeProps> = ({ onOpenKelolaKelas }) => {
  const {
    userRole,
    userProfile,
    courses,
    assignments,
    students,
    presentations,
    selectedDayIndex,
    setSelectedDayIndex,
    unreadCount,
    setActiveTab,
    updateAssignmentStatus,
  } = useApp();

  const [detailCourse, setDetailCourse] = useState<CourseItem | null>(null);
  const [detailAssignment, setDetailAssignment] = useState<AssignmentItem | null>(null);
  const [showFullCalendar, setShowFullCalendar] = useState(false);
  const [showAttendanceModal, setShowAttendanceModal] = useState(false);
  const [showPresentationModal, setShowPresentationModal] = useState(false);

  const selectedCourse = courses[selectedDayIndex] || courses[0];
  const featuredAssignment = assignments[0];

  const userStudentRecord = useMemo(() => {
    return (
      students.find((s) => s.nim === userProfile.nim) ||
      students.find((s) => s.name === userProfile.name) ||
      students[0]
    );
  }, [students, userProfile]);

  const userPresentation = useMemo(() => {
    return (
      presentations.find((p) => p.isUserGroup) ||
      presentations.find((p) => p.status === 'Berikutnya') ||
      presentations[0]
    );
  }, [presentations]);

  const dayAssignments = useMemo(
    () => assignments.filter((a) => a.courseId === selectedCourse?.id),
    [assignments, selectedCourse]
  );

  return (
    <div className="pb-24">
      <AppHeader
        variant="brand"
        unreadCount={unreadCount}
        onNotificationClick={() => setActiveTab('notifikasi')}
      />

      <main className="px-4 pt-3 space-y-4">
        <HeroBanner
          variant="home"
          title="Satu Ruang untuk"
          titleHighlight="Setiap Kelas"
          description="Semua informasi kelas, dalam satu tempat!"
        />

        {selectedCourse && (
          <CourseStatusCard
            course={selectedCourse}
            onClick={() => setDetailCourse(selectedCourse)}
          />
        )}

        <div className="space-y-2.5">
          <CalendarCard
            courses={courses}
            selectedDayIndex={selectedDayIndex}
            onSelectDay={setSelectedDayIndex}
            onViewAll={() => setShowFullCalendar(true)}
          />

          {/* Activity summary for chosen day */}
          {selectedCourse && (
            <div className="bg-[#FFFDF5] rounded-[18px] px-3.5 py-2.5 border border-[#173F20]/14 flex items-center justify-between gap-2 text-[12px]">
              <div className="min-w-0">
                <span className="font-bold text-[#173F20]">{selectedCourse.fullDate}: </span>
                <span className="text-[#263326]">
                  {selectedCourse.syllabus.find((s) => !s.completed)?.topic ||
                    selectedCourse.name}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setDetailCourse(selectedCourse)}
                className="text-[12px] font-bold text-[#477A35] whitespace-nowrap shrink-0 hover:underline"
              >
                Detail
              </button>
            </div>
          )}
        </div>

        {/* Fitur Khusus PJ — ONLY rendered when logged in as PJ Mata Kuliah */}
        {userRole === 'pj' && (
          <section
            aria-label="Fitur Khusus PJ"
            className="bg-[#FFFDF5] rounded-[22px] p-4 border-2 border-[#173F20]/20 soft-card-shadow flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-2xl bg-[#A8B98A] text-[#173F20] flex items-center justify-center shrink-0">
                <ClipboardList className="w-5 h-5" strokeWidth={2.2} />
              </div>
              <div className="min-w-0">
                <h3 className="text-[15px] font-extrabold text-[#173F20] leading-tight">
                  Fitur Khusus PJ
                </h3>
                <p className="text-[12px] text-[#263326] mt-0.5 leading-snug">
                  Kelola kebutuhan dan administrasi kelasmu.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenKelolaKelas}
              className="min-h-[42px] px-4 rounded-2xl bg-[#173F20] hover:bg-[#102E16] text-[#FFFDF5] text-[13px] font-bold whitespace-nowrap shrink-0 transition-colors active:scale-[0.98]"
            >
              Kelola Kelas
            </button>
          </section>
        )}

        {featuredAssignment && (
          <AssignmentCard
            assignment={featuredAssignment}
            onClick={() => setDetailAssignment(featuredAssignment)}
          />
        )}

        <div className="grid grid-cols-2 gap-3">
          <AcademicCard
            icon={<Users className="w-5 h-5" strokeWidth={2.1} />}
            title="Rekap Presensi"
            value={`${userStudentRecord?.attendanceRate ?? 92}%`}
            subtitle={userStudentRecord?.attendanceStatus || 'Hadir'}
            tone="sage"
            onClick={() => setShowAttendanceModal(true)}
          />

          <AcademicCard
            icon={<Presentation className="w-5 h-5" strokeWidth={2.1} />}
            title="Giliran Presentasi"
            value={userPresentation?.groupName || 'Kel. 2'}
            subtitle={userPresentation?.dateLabel}
            tone="yellow"
            onClick={() => setShowPresentationModal(true)}
          />
        </div>
      </main>

      {/* Modal Detail Mata Kuliah */}
      <Modal
        open={Boolean(detailCourse)}
        onClose={() => setDetailCourse(null)}
        title={detailCourse?.name || 'Detail Mata Kuliah'}
      >
        {detailCourse && (
          <div className="space-y-4">
            <div className="bg-[#FFFDF5] rounded-2xl p-4 border border-[#173F20]/10 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[12px] font-semibold text-[#477A35]">
                  {detailCourse.code} • {detailCourse.sks} SKS
                </span>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#477A35] text-[#FFFDF5]">
                  {detailCourse.status}
                </span>
              </div>
              <p className="text-[14px] font-bold text-[#173F20]">{detailCourse.lecturer}</p>
              <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[12px] text-[#263326]">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#477A35]" />
                  {detailCourse.dayLabel}, {detailCourse.time}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#477A35]" />
                  {detailCourse.room}
                </span>
              </div>
              <p className="text-[13px] text-[#263326] leading-relaxed pt-1">
                {detailCourse.description}
              </p>
            </div>

            <div>
              <h3 className="text-[14px] font-bold text-[#173F20] mb-2 flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-[#477A35]" />
                Silabus Perkuliahan
              </h3>
              <div className="space-y-2">
                {detailCourse.syllabus.map((item) => (
                  <div
                    key={item.week}
                    className="bg-[#FFFDF5] rounded-2xl px-3.5 py-2.5 border border-[#173F20]/8 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-[#477A35]">
                        Pertemuan {item.week} • {item.date}
                      </p>
                      <p className="text-[13px] font-semibold text-[#173F20] leading-snug">
                        {item.topic}
                      </p>
                    </div>
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 ${
                        item.completed ? 'text-[#477A35]' : 'text-[#A8B98A]/60'
                      }`}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-[14px] font-bold text-[#173F20] mb-2">Pengumuman Kelas</h3>
              {detailCourse.announcements.length > 0 ? (
                <div className="space-y-2">
                  {detailCourse.announcements.map((ann) => (
                    <div
                      key={ann.id}
                      className="bg-[#F5E99A]/45 rounded-2xl p-3.5 border border-[#173F20]/10"
                    >
                      <p className="text-[13px] font-bold text-[#173F20]">{ann.title}</p>
                      <p className="text-[12px] text-[#263326] mt-1 leading-relaxed">
                        {ann.content}
                      </p>
                      <p className="text-[11px] text-[#556653] mt-1.5">
                        {ann.author} • {ann.date}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-[13px] text-[#556653] bg-[#FFFDF5] rounded-2xl p-3.5 border border-[#173F20]/8">
                  Belum ada pengumuman baru untuk mata kuliah ini.
                </p>
              )}
            </div>

            <div>
              <h3 className="text-[14px] font-bold text-[#173F20] mb-2">Daftar Tugas Terkait</h3>
              {dayAssignments.length > 0 ? (
                <div className="space-y-2">
                  {dayAssignments.map((task) => (
                    <button
                      key={task.id}
                      type="button"
                      onClick={() => {
                        setDetailCourse(null);
                        setDetailAssignment(task);
                      }}
                      className="w-full text-left bg-[#A8B98A] rounded-2xl p-3.5 flex items-center justify-between gap-2"
                    >
                      <div>
                        <p className="text-[13px] font-bold text-[#173F20]">{task.title}</p>
                        <p className="text-[12px] text-[#263326]/80">
                          Deadline: {task.deadlineLabel} • {task.status}
                        </p>
                      </div>
                      <span className="text-[12px] font-bold text-[#173F20]">Buka →</span>
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-[13px] text-[#556653] bg-[#FFFDF5] rounded-2xl p-3.5 border border-[#173F20]/8">
                  Tidak ada tugas aktif pada mata kuliah ini.
                </p>
              )}
            </div>
          </div>
        )}
      </Modal>

      {/* Modal Detail Tugas */}
      <Modal
        open={Boolean(detailAssignment)}
        onClose={() => setDetailAssignment(null)}
        title="Detail Tugas"
      >
        {detailAssignment && (
          <div className="space-y-4">
            <div className="bg-[#FFFDF5] rounded-2xl p-4 border border-[#173F20]/10 space-y-2">
              <span className="text-[12px] font-semibold text-[#477A35]">
                {detailAssignment.courseName}
              </span>
              <h3 className="text-[17px] font-bold text-[#173F20]">{detailAssignment.title}</h3>
              <p className="text-[12px] font-semibold text-[#173F20] bg-[#F5E99A] inline-block px-2.5 py-1 rounded-lg">
                Deadline: {detailAssignment.deadlineFull}
              </p>
              <p className="text-[13px] text-[#263326] leading-relaxed pt-1">
                {detailAssignment.description}
              </p>
            </div>

            <div className="bg-[#FFFDF5] rounded-2xl p-4 border border-[#173F20]/10">
              <p className="text-[13px] font-bold text-[#173F20] mb-2">Status Pengerjaan</p>
              <div className="grid grid-cols-3 gap-2">
                {(['Belum Dikerjakan', 'Sedang Dikerjakan', 'Selesai'] as AssignmentStatus[]).map(
                  (status) => {
                    const active = detailAssignment.status === status;
                    return (
                      <button
                        key={status}
                        type="button"
                        onClick={() => {
                          updateAssignmentStatus(detailAssignment.id, status);
                          setDetailAssignment({ ...detailAssignment, status });
                        }}
                        className={`min-h-[42px] px-2 py-1.5 rounded-xl text-[11px] font-bold leading-tight transition-colors ${
                          active
                            ? 'bg-[#173F20] text-[#FFFDF5]'
                            : 'bg-[#FBF7E9] text-[#263326] border border-[#173F20]/10'
                        }`}
                      >
                        {status}
                      </button>
                    );
                  }
                )}
              </div>
            </div>

            <div className="bg-[#A8B98A] rounded-2xl p-4">
              <p className="text-[12px] font-bold text-[#173F20]">Informasi Tambahan</p>
              <p className="text-[13px] text-[#263326] mt-1 leading-relaxed">
                {detailAssignment.notes}
              </p>
            </div>

            {assignments.length > 1 && (
              <div>
                <p className="text-[13px] font-bold text-[#173F20] mb-2">Semua Tugas Aktif</p>
                <div className="space-y-2">
                  {assignments.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setDetailAssignment(item)}
                      className={`w-full text-left p-3 rounded-2xl border transition-colors ${
                        item.id === detailAssignment.id
                          ? 'bg-[#F5E99A]/60 border-[#173F20]/30'
                          : 'bg-[#FFFDF5] border-[#173F20]/8'
                      }`}
                    >
                      <p className="text-[13px] font-bold text-[#173F20]">{item.title}</p>
                      <p className="text-[11px] text-[#4C5C4A]">
                        {item.courseName} • {item.deadlineLabel} • {item.status}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* Modal Kalender Akademik Lengkap */}
      <Modal
        open={showFullCalendar}
        onClose={() => setShowFullCalendar(false)}
        title="Kalender Akademik & Silabus"
      >
        <div className="space-y-3">
          <div className="bg-[#A8B98A] rounded-2xl p-3.5 flex items-center gap-3">
            <CalendarDays className="w-5 h-5 text-[#173F20] shrink-0" />
            <div>
              <p className="text-[13px] font-bold text-[#173F20]">Desember 2026 • Pekan 14</p>
              <p className="text-[12px] text-[#263326]/85">
                Universitas Negeri Jakarta — Semester Ganjil 2026/2027
              </p>
            </div>
          </div>

          {courses.map((course, idx) => (
            <button
              key={course.id}
              type="button"
              onClick={() => {
                setSelectedDayIndex(idx);
                setShowFullCalendar(false);
                setDetailCourse(course);
              }}
              className={`w-full text-left rounded-2xl p-3.5 border transition-colors ${
                idx === selectedDayIndex
                  ? 'bg-[#F5E99A]/55 border-[#173F20]/25'
                  : 'bg-[#FFFDF5] border-[#173F20]/10'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-bold text-[#477A35]">{course.fullDate}</span>
                <span className="text-[11px] font-semibold text-[#173F20]">{course.status}</span>
              </div>
              <p className="text-[15px] font-bold text-[#173F20] mt-0.5">{course.name}</p>
              <p className="text-[12px] text-[#4C5C4A] mt-0.5">
                {course.time} • {course.room} • {course.lecturer}
              </p>
            </button>
          ))}
        </div>
      </Modal>

      {/* Modal Rekap Presensi */}
      <Modal
        open={showAttendanceModal}
        onClose={() => setShowAttendanceModal(false)}
        title="Rekap Presensi Mahasiswa"
      >
        <div className="space-y-3">
          <div className="bg-[#A8B98A] rounded-2xl p-4 flex items-center justify-between">
            <div>
              <p className="text-[12px] font-semibold text-[#263326]/80">Persentase Kehadiran</p>
              <p className="text-[28px] font-extrabold text-[#173F20] tabular-nums">
                {userStudentRecord?.attendanceRate ?? 92}%
              </p>
              <p className="text-[12px] text-[#173F20] font-medium">
                Status pertemuan terakhir: {userStudentRecord?.attendanceStatus || 'Hadir'}
              </p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-[#FFFDF5] flex items-center justify-center text-[#477A35]">
              <UserCheck className="w-6 h-6" />
            </div>
          </div>

          <div className="space-y-2">
            {courses.map((c) => (
              <div
                key={c.id}
                className="bg-[#FFFDF5] rounded-2xl p-3.5 border border-[#173F20]/8 flex items-center justify-between"
              >
                <div>
                  <p className="text-[14px] font-bold text-[#173F20]">{c.name}</p>
                  <p className="text-[12px] text-[#556653]">
                    {c.dayLabel} • {c.room}
                  </p>
                </div>
                <span className="text-[13px] font-bold text-[#477A35] tabular-nums">
                  {c.id === 'course-1'
                    ? `${userStudentRecord?.attendanceRate ?? 92}%`
                    : '94%'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Modal>

      {/* Modal Giliran Presentasi */}
      <Modal
        open={showPresentationModal}
        onClose={() => setShowPresentationModal(false)}
        title="Jadwal Giliran Presentasi"
      >
        <div className="space-y-3">
          {presentations.map((group) => (
            <div
              key={group.id}
              className={`rounded-2xl p-4 border ${
                group.isUserGroup
                  ? 'bg-[#F5E99A]/55 border-[#173F20]/25'
                  : 'bg-[#FFFDF5] border-[#173F20]/10'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[13px] font-extrabold text-[#173F20]">
                  Urutan {group.order} • {group.groupName}
                  {group.isUserGroup ? ' (Kelompokmu)' : ''}
                </span>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#FFFDF5] text-[#173F20]">
                  {group.status}
                </span>
              </div>
              <p className="text-[14px] font-bold text-[#173F20] mt-1.5">{group.topic}</p>
              <p className="text-[12px] text-[#477A35] font-semibold mt-0.5">
                {group.courseName} • {group.dateLabel}
              </p>
              <p className="text-[12px] text-[#4C5C4A] mt-1.5">
                Anggota: {group.members.join(', ')}
              </p>
            </div>
          ))}
        </div>
      </Modal>
    </div>
  );
};
