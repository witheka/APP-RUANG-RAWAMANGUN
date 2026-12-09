import React, { useMemo, useState } from 'react';
import {
  Calendar,
  CalendarCheck,
  Check,
  ChevronRight,
  Clock,
  FileText,
  UserPlus,
} from 'lucide-react';
import { AppHeader } from '../components/AppHeader';
import { EmptyState } from '../components/EmptyState';
import { HeroBanner } from '../components/HeroBanner';
import { LecturerAvatarIllustration, StudentAvatarIllustration } from '../components/Illustrations';
import { LecturerCard } from '../components/LecturerCard';
import { Modal } from '../components/Modal';
import { useApp } from '../context/AppContext';
import { ConsultationAgenda, GroupCandidate, LecturerItem } from '../types';

type GroupViewMode = 'main' | 'matchmaker' | 'booking';

const SCHEDULE_OPTIONS = [
  'Semua Jadwal',
  'Senin Sore',
  'Selasa Siang',
  'Rabu Siang',
  'Kamis Sore',
  'Jumat Siang',
  'Sabtu Pagi',
];

const ROLE_OPTIONS = [
  'Semua Peran',
  'Ketua / Koordinator',
  'Penulis & Riset',
  'Desainer Slide',
  'Presenter',
  'Editor Media',
];

const COURSE_OPTIONS = [
  'Semua Mata Kuliah',
  'Pengantar Komunikasi',
  'Teori Komunikasi',
  'Penulisan Naskah PR',
  'Analisis Media Digital',
  'Etika & Hukum Media',
];

export const Groups: React.FC = () => {
  const {
    lecturers,
    groupCandidates,
    invitedCandidateIds,
    consultations,
    setActiveTab,
    toggleInviteCandidate,
    bookConsultation,
  } = useApp();

  const [viewMode, setViewMode] = useState<GroupViewMode>('main');

  // Matchmaker filters
  const [filterCourse, setFilterCourse] = useState('Semua Mata Kuliah');
  const [filterSchedule, setFilterSchedule] = useState('Semua Jadwal');
  const [filterRole, setFilterRole] = useState('Semua Peran');
  const [groupSize, setGroupSize] = useState(4);
  const [selectedCandidate, setSelectedCandidate] = useState<GroupCandidate | null>(null);

  // Lecturer & Booking state
  const [showAllLecturers, setShowAllLecturers] = useState(false);
  const [bookingLecturer, setBookingLecturer] = useState<LecturerItem>(lecturers[0]);
  const [selectedDate, setSelectedDate] = useState(lecturers[0].availableDates[0]);
  const [selectedTime, setSelectedTime] = useState(lecturers[0].timeSlots[1]);
  const [consultType, setConsultType] = useState('Bimbingan Skripsi / Riset');
  const [consultTopic, setConsultTopic] = useState('');
  const [bookingSuccessData, setBookingSuccessData] = useState<ConsultationAgenda | null>(null);

  // Agenda Detail modal
  const [detailAgenda, setDetailAgenda] = useState<ConsultationAgenda | null>(null);
  const [showAgendaCalendarModal, setShowAgendaCalendarModal] = useState(false);

  const featuredLecturer = lecturers[0];
  const latestAgenda = consultations[0];

  const matchingCandidates = useMemo(() => {
    return groupCandidates.filter((cand) => {
      const courseOk =
        filterCourse === 'Semua Mata Kuliah' || cand.courses.includes(filterCourse);
      const schedOk =
        filterSchedule === 'Semua Jadwal' || cand.freeSchedules.includes(filterSchedule);
      const roleOk = filterRole === 'Semua Peran' || cand.roleSkill === filterRole;
      return courseOk && schedOk && roleOk;
    });
  }, [groupCandidates, filterCourse, filterSchedule, filterRole]);

  const openBookingFor = (lecturer: LecturerItem) => {
    setBookingLecturer(lecturer);
    setSelectedDate(lecturer.availableDates[0]);
    setSelectedTime(lecturer.timeSlots[0]);
    setBookingSuccessData(null);
    setViewMode('booking');
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const topicText = consultTopic.trim() || 'Konsultasi Perkuliahan & Tugas';
    bookConsultation({
      lecturer: bookingLecturer,
      dateLabel: selectedDate,
      timeSlot: selectedTime,
      type: consultType,
      topic: topicText,
    });
    setBookingSuccessData({
      id: 'preview',
      lecturerId: bookingLecturer.id,
      lecturerName: bookingLecturer.name,
      dateLabel: `${selectedDate} 2026`,
      timeSlot: selectedTime,
      type: consultType,
      topic: topicText,
      status: 'Terjadwal',
    });
    setConsultTopic('');
  };

  // Sub-page: Pencarian Anggota Kelompok
  if (viewMode === 'matchmaker') {
    return (
      <div className="pb-24">
        <AppHeader
          variant="subpage"
          title="Cari Anggota Kelompok"
          onBack={() => setViewMode('main')}
        />
        <main className="px-4 pt-3 space-y-4">
          <div className="bg-[#FFFDF5] rounded-[22px] p-4 border border-[#173F20]/10 soft-card-shadow space-y-3">
            <div>
              <label className="block text-[12px] font-bold text-[#173F20] mb-1">
                Mata Kuliah
              </label>
              <select
                value={filterCourse}
                onChange={(e) => setFilterCourse(e.target.value)}
                className="w-full h-11 px-3 rounded-2xl bg-[#FBF7E9] border border-[#173F20]/15 text-[13px] font-medium text-[#173F20]"
              >
                {COURSE_OPTIONS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[12px] font-bold text-[#173F20] mb-1">
                  Jadwal Luang
                </label>
                <select
                  value={filterSchedule}
                  onChange={(e) => setFilterSchedule(e.target.value)}
                  className="w-full h-11 px-2.5 rounded-2xl bg-[#FBF7E9] border border-[#173F20]/15 text-[12px] font-medium text-[#173F20]"
                >
                  {SCHEDULE_OPTIONS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[12px] font-bold text-[#173F20] mb-1">
                  Peran Dibutuhkan
                </label>
                <select
                  value={filterRole}
                  onChange={(e) => setFilterRole(e.target.value)}
                  className="w-full h-11 px-2.5 rounded-2xl bg-[#FBF7E9] border border-[#173F20]/15 text-[12px] font-medium text-[#173F20]"
                >
                  {ROLE_OPTIONS.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="text-[12px] font-bold text-[#173F20]">
                Target Anggota: <span className="tabular-nums">{groupSize} Mahasiswa</span>
              </span>
              <div className="flex items-center gap-1.5">
                {[3, 4, 5].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setGroupSize(num)}
                    className={`w-9 h-9 rounded-xl text-[12px] font-bold transition-colors ${
                      groupSize === num
                        ? 'bg-[#173F20] text-[#FFFDF5]'
                        : 'bg-[#FBF7E9] text-[#263326] border border-[#173F20]/12'
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <h2 className="text-[15px] font-bold text-[#173F20]">
              Rekomendasi Teman ({matchingCandidates.length})
            </h2>
            <span className="text-[12px] font-semibold text-[#477A35] tabular-nums">
              Terundang: {invitedCandidateIds.length}
            </span>
          </div>

          {matchingCandidates.length > 0 ? (
            <div className="space-y-3">
              {matchingCandidates.map((cand) => {
                const isInvited = invitedCandidateIds.includes(cand.id);
                return (
                  <div
                    key={cand.id}
                    className="bg-[#FFFDF5] rounded-[22px] p-4 border border-[#173F20]/10 soft-card-shadow space-y-3"
                  >
                    <div className="flex items-start gap-3">
                      <StudentAvatarIllustration seed={cand.seed} className="w-12 h-12 shrink-0" />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-[15px] font-bold text-[#173F20] truncate">
                            {cand.name}
                          </h3>
                          <span className="text-[11px] font-bold text-[#173F20] bg-[#F5E99A] px-2 py-0.5 rounded-lg shrink-0">
                            {cand.roleSkill}
                          </span>
                        </div>
                        <p className="text-[12px] text-[#477A35] font-medium truncate">
                          {cand.prodi}
                        </p>
                        <p className="text-[12px] text-[#4C5C4A] mt-1">
                          Jadwal kosong: {cand.freeSchedules.join(', ')}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedCandidate(cand)}
                        className="min-h-[42px] rounded-xl bg-[#FBF7E9] hover:bg-[#ECE7D4] text-[#173F20] text-[12px] font-bold border border-[#173F20]/12"
                      >
                        Lihat Profil
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleInviteCandidate(cand.id, cand.name)}
                        className={`min-h-[42px] rounded-xl text-[12px] font-bold flex items-center justify-center gap-1.5 transition-colors ${
                          isInvited
                            ? 'bg-[#A8B98A] text-[#173F20]'
                            : 'bg-[#173F20] text-[#FFFDF5]'
                        }`}
                      >
                        {isInvited ? (
                          <>
                            <Check className="w-4 h-4" /> Diundang
                          </>
                        ) : (
                          <>
                            <UserPlus className="w-4 h-4" /> Ajak Bergabung
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <EmptyState
              title="Belum ada teman yang cocok"
              description="Coba pilih jadwal luang atau peran yang lebih umum untuk melihat lebih banyak mahasiswa UNJ."
              actionLabel="Reset Filter"
              onAction={() => {
                setFilterCourse('Semua Mata Kuliah');
                setFilterSchedule('Semua Jadwal');
                setFilterRole('Semua Peran');
              }}
            />
          )}
        </main>

        {/* Modal Profil Mahasiswa */}
        <Modal
          open={Boolean(selectedCandidate)}
          onClose={() => setSelectedCandidate(null)}
          title="Profil Calon Anggota"
        >
          {selectedCandidate && (
            <div className="space-y-4">
              <div className="flex items-center gap-3.5 bg-[#FFFDF5] rounded-2xl p-4 border border-[#173F20]/10">
                <StudentAvatarIllustration
                  seed={selectedCandidate.seed}
                  className="w-14 h-14 shrink-0"
                />
                <div>
                  <h3 className="text-[16px] font-bold text-[#173F20]">
                    {selectedCandidate.name}
                  </h3>
                  <p className="text-[12px] text-[#477A35] font-semibold">
                    NIM {selectedCandidate.nim} • {selectedCandidate.roleSkill}
                  </p>
                  <p className="text-[12px] text-[#4C5C4A]">{selectedCandidate.prodi}</p>
                </div>
              </div>

              <div className="bg-[#FFFDF5] rounded-2xl p-4 border border-[#173F20]/10 space-y-2">
                <p className="text-[12px] font-bold text-[#173F20]">Tentang & Keahlian</p>
                <p className="text-[13px] text-[#263326] leading-relaxed">
                  {selectedCandidate.bio}
                </p>
                <p className="text-[12px] font-bold text-[#173F20] pt-1">Mata Kuliah Diikuti</p>
                <p className="text-[12px] text-[#4C5C4A]">
                  {selectedCandidate.courses.join(' • ')}
                </p>
                <p className="text-[12px] font-bold text-[#173F20] pt-1">Jadwal Kosong</p>
                <p className="text-[12px] text-[#4C5C4A]">
                  {selectedCandidate.freeSchedules.join(' • ')}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  toggleInviteCandidate(selectedCandidate.id, selectedCandidate.name);
                  setSelectedCandidate(null);
                }}
                className="w-full min-h-[46px] rounded-2xl bg-[#173F20] text-[#FFFDF5] font-bold text-[14px]"
              >
                {invitedCandidateIds.includes(selectedCandidate.id)
                  ? 'Batalkan Undangan'
                  : 'Ajak Bergabung ke Kelompok'}
              </button>
            </div>
          )}
        </Modal>
      </div>
    );
  }

  // Sub-page: Booking Bimbingan Dosen
  if (viewMode === 'booking') {
    return (
      <div className="pb-24">
        <AppHeader
          variant="subpage"
          title="Booking Bimbingan Dosen"
          onBack={() => setViewMode('main')}
        />
        <main className="px-4 pt-3 space-y-4">
          {bookingSuccessData ? (
            <div className="bg-[#FFFDF5] rounded-[24px] p-5 border border-[#477A35]/25 soft-card-shadow space-y-3 text-center">
              <div className="w-12 h-12 rounded-2xl bg-[#477A35] text-[#FFFDF5] flex items-center justify-center mx-auto">
                <CalendarCheck className="w-6 h-6" />
              </div>
              <h2 className="text-[17px] font-bold text-[#173F20]">
                Booking Bimbingan Berhasil!
              </h2>
              <p className="text-[13px] text-[#4C5C4A]">
                Jadwal konsultasi kamu telah dicatat dalam Agenda Konsultasi (mode simulasi).
              </p>
              <div className="bg-[#FBF7E9] rounded-2xl p-3.5 text-left space-y-1 text-[13px]">
                <p className="font-bold text-[#173F20]">{bookingSuccessData.lecturerName}</p>
                <p className="text-[#4C5C4A]">
                  {bookingSuccessData.dateLabel} • {bookingSuccessData.timeSlot}
                </p>
                <p className="text-[#477A35] font-semibold">{bookingSuccessData.type}</p>
                <p className="text-[#263326]">Topik: {bookingSuccessData.topic}</p>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setBookingSuccessData(null)}
                  className="min-h-[44px] rounded-2xl bg-[#F5E99A] text-[#173F20] text-[13px] font-bold"
                >
                  Buat Jadwal Lain
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('main')}
                  className="min-h-[44px] rounded-2xl bg-[#173F20] text-[#FFFDF5] text-[13px] font-bold"
                >
                  Kembali ke Grup
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleConfirmBooking} className="space-y-4">
              {/* Pilih Dosen */}
              <div className="bg-[#FFFDF5] rounded-[22px] p-4 border border-[#173F20]/10 soft-card-shadow space-y-3">
                <label className="block text-[12px] font-bold text-[#173F20]">
                  Dosen Pembimbing
                </label>
                <div className="flex items-center gap-3">
                  <LecturerAvatarIllustration
                    variant={bookingLecturer.avatarVariant}
                    className="w-12 h-12 shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <select
                      value={bookingLecturer.id}
                      onChange={(e) => {
                        const found = lecturers.find((l) => l.id === e.target.value);
                        if (found) {
                          setBookingLecturer(found);
                          setSelectedDate(found.availableDates[0]);
                          setSelectedTime(found.timeSlots[0]);
                        }
                      }}
                      className="w-full h-10 px-2.5 rounded-xl bg-[#FBF7E9] border border-[#173F20]/15 text-[14px] font-bold text-[#173F20]"
                    >
                      {lecturers.map((l) => (
                        <option key={l.id} value={l.id}>
                          {l.name} ({l.field})
                        </option>
                      ))}
                    </select>
                    <p className="text-[11px] text-[#556653] mt-1">{bookingLecturer.office}</p>
                  </div>
                </div>
              </div>

              {/* Pilih Tanggal */}
              <div className="bg-[#FFFDF5] rounded-[22px] p-4 border border-[#173F20]/10 soft-card-shadow space-y-2.5">
                <label className="block text-[13px] font-bold text-[#173F20]">
                  Pilih Tanggal Konsultasi
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {bookingLecturer.availableDates.map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setSelectedDate(d)}
                      className={`min-h-[44px] px-2 rounded-2xl text-[12px] font-bold border transition-colors ${
                        selectedDate === d
                          ? 'bg-[#F5E99A] border-[#173F20]/30 text-[#173F20]'
                          : 'bg-[#FBF7E9] border-[#173F20]/10 text-[#4C5C4A]'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              {/* Pilih Jam */}
              <div className="bg-[#FFFDF5] rounded-[22px] p-4 border border-[#173F20]/10 soft-card-shadow space-y-2.5">
                <label className="block text-[13px] font-bold text-[#173F20]">
                  Slot Waktu Tersedia
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {bookingLecturer.timeSlots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedTime(slot)}
                      className={`min-h-[42px] rounded-xl text-[12px] font-bold tabular-nums border transition-colors ${
                        selectedTime === slot
                          ? 'bg-[#173F20] text-[#FFFDF5] border-[#173F20]'
                          : 'bg-[#FBF7E9] text-[#263326] border-[#173F20]/10'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              {/* Jenis & Topik */}
              <div className="bg-[#FFFDF5] rounded-[22px] p-4 border border-[#173F20]/10 soft-card-shadow space-y-3">
                <div>
                  <label className="block text-[12px] font-bold text-[#173F20] mb-1">
                    Jenis Konsultasi
                  </label>
                  <select
                    value={consultType}
                    onChange={(e) => setConsultType(e.target.value)}
                    className="w-full h-11 px-3 rounded-2xl bg-[#FBF7E9] border border-[#173F20]/15 text-[13px]"
                  >
                    <option value="Bimbingan Skripsi / Riset">Bimbingan Skripsi / Riset</option>
                    <option value="Konsultasi Tugas Kuliah">Konsultasi Tugas Kuliah</option>
                    <option value="Review Proposal">Review Proposal</option>
                    <option value="Bimbingan Akademik / KRS">Bimbingan Akademik / KRS</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[12px] font-bold text-[#173F20] mb-1">
                    Topik Pembahasan
                  </label>
                  <textarea
                    rows={3}
                    value={consultTopic}
                    onChange={(e) => setConsultTopic(e.target.value)}
                    placeholder="Contoh: Revisi BAB 1 dan penentuan instrumen penelitian..."
                    className="w-full p-3 rounded-2xl bg-[#FBF7E9] border border-[#173F20]/15 text-[13px]"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full min-h-[48px] rounded-2xl bg-[#173F20] hover:bg-[#23542E] text-[#FFFDF5] font-bold text-[14px]"
              >
                Konfirmasi Booking Bimbingan
              </button>
            </form>
          )}
        </main>
      </div>
    );
  }

  // Main View: Consultation & Group Matchmaker
  return (
    <div className="pb-24">
      <AppHeader
        variant="subpage"
        title="Consultation & Group Matchmaker"
        onBack={() => setActiveTab('beranda')}
        rightAction={
          <button
            type="button"
            onClick={() => setShowAgendaCalendarModal(true)}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-[#173F20] hover:bg-[#173F20]/8"
            aria-label="Lihat kalender konsultasi"
          >
            <Calendar className="w-5 h-5" strokeWidth={2.1} />
          </button>
        }
      />

      <main className="px-4 pt-3 space-y-5">
        <HeroBanner
          variant="grup"
          title="Cocokkan Kelompokmu dengan Teman yang Seviasi!"
          description="Berdasarkan jadwal luang dan pembagian peran."
          ctaLabel="Cari Anggota Kelompok →"
          onCtaClick={() => setViewMode('matchmaker')}
        />

        <section aria-labelledby="booking-dosen-heading" className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 id="booking-dosen-heading" className="text-[16px] font-bold text-[#173F20]">
              Booking Bimbingan Dosen
            </h2>
            <button
              type="button"
              onClick={() => setShowAllLecturers(true)}
              className="text-[13px] font-semibold text-[#477A35] hover:text-[#173F20] py-1 px-1.5 rounded-lg"
            >
              Lihat Semua →
            </button>
          </div>

          <LecturerCard lecturer={featuredLecturer} onSelectSchedule={openBookingFor} />
        </section>

        {latestAgenda && (
          <button
            type="button"
            onClick={() => setDetailAgenda(latestAgenda)}
            className="w-full text-left bg-[#A8B98A] hover:bg-[#9CB07B] rounded-[22px] p-4 soft-card-shadow border border-[#173F20]/15 flex items-center gap-3.5 active:scale-[0.99] transition-all"
          >
            <div className="w-11 h-11 rounded-2xl bg-[#FFFDF5] text-[#477A35] flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5" strokeWidth={2.2} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[12px] font-bold text-[#173F20]">Agenda Konsultasi</p>
              <h3 className="text-[15px] font-extrabold text-[#173F20] truncate">
                {latestAgenda.topic}
              </h3>
              <p className="text-[12px] font-medium text-[#263326] mt-0.5 truncate">
                {latestAgenda.lecturerName} • {latestAgenda.dateLabel}
              </p>
            </div>
            <ChevronRight className="w-5 h-5 text-[#173F20] shrink-0" />
          </button>
        )}
      </main>

      {/* Modal Daftar Semua Dosen */}
      <Modal
        open={showAllLecturers}
        onClose={() => setShowAllLecturers(false)}
        title="Daftar Dosen Pembimbing"
      >
        <div className="space-y-3">
          {lecturers.map((lec) => (
            <LecturerCard
              key={lec.id}
              lecturer={lec}
              onSelectSchedule={(chosen) => {
                setShowAllLecturers(false);
                openBookingFor(chosen);
              }}
            />
          ))}
        </div>
      </Modal>

      {/* Modal Detail Agenda Konsultasi */}
      <Modal
        open={Boolean(detailAgenda)}
        onClose={() => setDetailAgenda(null)}
        title="Detail Agenda Konsultasi"
      >
        {detailAgenda && (
          <div className="space-y-4">
            <div className="bg-[#FFFDF5] rounded-2xl p-4 border border-[#173F20]/10 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[12px] font-semibold text-[#477A35]">
                  {detailAgenda.type}
                </span>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#477A35] text-[#FFFDF5]">
                  {detailAgenda.status}
                </span>
              </div>
              <h3 className="text-[17px] font-bold text-[#173F20]">{detailAgenda.topic}</h3>
              <p className="text-[14px] font-semibold text-[#263326]">
                Dosen: {detailAgenda.lecturerName}
              </p>
              <div className="flex items-center gap-4 text-[12px] text-[#4C5C4A] pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#477A35]" />
                  {detailAgenda.dateLabel}
                </span>
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Clock className="w-3.5 h-3.5 text-[#477A35]" />
                  {detailAgenda.timeSlot}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setDetailAgenda(null);
                openBookingFor(featuredLecturer);
              }}
              className="w-full min-h-[44px] rounded-2xl bg-[#173F20] text-[#FFFDF5] text-[13px] font-bold"
            >
              Jadwalkan Konsultasi Baru
            </button>
          </div>
        )}
      </Modal>

      {/* Modal Kalender Semua Konsultasi */}
      <Modal
        open={showAgendaCalendarModal}
        onClose={() => setShowAgendaCalendarModal(false)}
        title="Semua Agenda Konsultasi"
      >
        <div className="space-y-2.5">
          {consultations.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setShowAgendaCalendarModal(false);
                setDetailAgenda(item);
              }}
              className="w-full text-left bg-[#FFFDF5] rounded-2xl p-3.5 border border-[#173F20]/10 space-y-1"
            >
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-bold text-[#477A35]">{item.lecturerName}</span>
                <span className="text-[11px] font-semibold text-[#173F20]">{item.status}</span>
              </div>
              <p className="text-[14px] font-bold text-[#173F20]">{item.topic}</p>
              <p className="text-[12px] text-[#4C5C4A] tabular-nums">
                {item.dateLabel} • {item.timeSlot}
              </p>
            </button>
          ))}
        </div>
      </Modal>
    </div>
  );
};
