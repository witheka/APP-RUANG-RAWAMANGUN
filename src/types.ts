export type MainTab = 'beranda' | 'materi' | 'grup' | 'notifikasi' | 'profil';

export type UserRole = 'mahasiswa' | 'pj';

export type ClassStatusType = 'On Time' | 'Pindah Ruang' | 'Daring' | 'Reschedule';

export interface SyllabusWeek {
  week: number;
  topic: string;
  date: string;
  completed: boolean;
}

export interface CourseAnnouncement {
  id: string;
  title: string;
  content: string;
  date: string;
  author: string;
}

export interface CourseItem {
  id: string;
  dayIndex: number; // 0 = Senin 8, 1 = Selasa 9, 2 = Rabu 10, 3 = Kamis 11, 4 = Jumat 12
  dayLabel: string;
  dateNum: string;
  fullDate: string;
  name: string;
  code: string;
  lecturer: string;
  time: string;
  room: string;
  status: ClassStatusType;
  description: string;
  sks: number;
  syllabus: SyllabusWeek[];
  announcements: CourseAnnouncement[];
}

export type AssignmentStatus = 'Belum Dikerjakan' | 'Sedang Dikerjakan' | 'Selesai';

export interface AssignmentItem {
  id: string;
  title: string;
  courseId: string;
  courseName: string;
  deadlineLabel: string;
  deadlineFull: string;
  description: string;
  status: AssignmentStatus;
  notes: string;
  submittedCount: number;
  totalStudents: number;
}

export type AttendanceStatus = 'Hadir' | 'Izin' | 'Sakit' | 'Alpa';

export interface StudentRosterItem {
  id: string;
  name: string;
  nim: string;
  prodi: string;
  attendanceStatus: AttendanceStatus;
  attendanceRate: number; // percentage
  taskSubmitted: boolean;
  seed: number;
}

export interface PresentationGroup {
  id: string;
  groupName: string;
  order: number;
  courseName: string;
  topic: string;
  dateLabel: string;
  members: string[];
  isUserGroup?: boolean;
  status: 'Selesai' | 'Berikutnya' | 'Terjadwal';
}

export type MaterialCategory = 'Semua' | 'Catatan' | 'Ringkasan' | 'Flashcard';

export interface FlashcardPair {
  id: string;
  question: string;
  answer: string;
}

export interface DiscussionComment {
  id: string;
  author: string;
  timeAgo: string;
  text: string;
}

export interface MaterialItem {
  id: string;
  title: string;
  courseName: string;
  uploader: string;
  category: 'Catatan' | 'Ringkasan' | 'Flashcard' | 'Diskusi';
  downloads: number;
  viewsLabel: string;
  viewsCount: number;
  description: string;
  fileInfo: string;
  isDiscussion?: boolean;
  discussionReplyCount?: number;
  discussionLatest?: string;
  comments?: DiscussionComment[];
  flashcards?: FlashcardPair[];
  previewText?: string;
}

export interface GroupCandidate {
  id: string;
  name: string;
  nim: string;
  prodi: string;
  courses: string[];
  freeSchedules: string[];
  roleSkill: string;
  bio: string;
  seed: number;
}

export interface LecturerItem {
  id: string;
  name: string;
  field: string;
  nextSchedule: string;
  office: string;
  avatarVariant: 'male-glasses' | 'female-hijab' | 'male-senior';
  availableDates: string[];
  timeSlots: string[];
  bio: string;
}

export interface ConsultationAgenda {
  id: string;
  lecturerId: string;
  lecturerName: string;
  dateLabel: string;
  timeSlot: string;
  type: string;
  topic: string;
  status: 'Terjadwal' | 'Menunggu Konfirmasi' | 'Selesai';
}

export type NotificationCategory = 'pengumuman' | 'tugas' | 'materi' | 'kelompok' | 'bimbingan';

export interface NotificationItem {
  id: string;
  category: NotificationCategory;
  title: string;
  message: string;
  timeLabel: string;
  isRead: boolean;
  targetTab?: MainTab;
}

export interface UserProfile {
  name: string;
  nim: string;
  prodi: string;
  university: string;
  semester: string;
  email: string;
  dosenPA: string;
}
