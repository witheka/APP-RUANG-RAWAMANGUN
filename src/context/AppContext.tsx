import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  INITIAL_ASSIGNMENTS,
  INITIAL_CONSULTATIONS,
  INITIAL_COURSES,
  INITIAL_GROUP_CANDIDATES,
  INITIAL_LECTURERS,
  INITIAL_MATERIALS,
  INITIAL_NOTIFICATIONS,
  INITIAL_PRESENTATIONS,
  INITIAL_STUDENTS,
  INITIAL_USER_PROFILE,
} from '../data/mockData';
import {
  AssignmentItem,
  AssignmentStatus,
  AttendanceStatus,
  ClassStatusType,
  ConsultationAgenda,
  CourseItem,
  GroupCandidate,
  LecturerItem,
  MainTab,
  MaterialItem,
  NotificationItem,
  PresentationGroup,
  StudentRosterItem,
  UserProfile,
  UserRole,
} from '../types';

const STORAGE_KEY = 'ruang_rawamangun_state_v2';

interface PersistedState {
  userRole: UserRole;
  userProfile: UserProfile;
  courses: CourseItem[];
  assignments: AssignmentItem[];
  students: StudentRosterItem[];
  presentations: PresentationGroup[];
  materials: MaterialItem[];
  savedMaterialIds: string[];
  invitedCandidateIds: string[];
  consultations: ConsultationAgenda[];
  notifications: NotificationItem[];
}

interface ToastState {
  id: number;
  message: string;
  type?: 'success' | 'info';
}

interface AppContextValue extends PersistedState {
  activeTab: MainTab;
  setActiveTab: (tab: MainTab) => void;
  selectedDayIndex: number;
  setSelectedDayIndex: (idx: number) => void;
  lecturers: LecturerItem[];
  groupCandidates: GroupCandidate[];
  unreadCount: number;
  toast: ToastState | null;
  showToast: (message: string, type?: 'success' | 'info') => void;
  switchRole: (role: UserRole) => void;
  updateProfile: (updated: Partial<UserProfile>) => void;
  // Assignment actions
  updateAssignmentStatus: (id: string, status: AssignmentStatus) => void;
  addAssignment: (payload: { title: string; courseId: string; deadlineLabel: string; deadlineFull: string; description: string; notes: string }) => void;
  updateAssignment: (id: string, updated: Partial<AssignmentItem>) => void;
  // Schedule & Announcements (PJ)
  updateCourseSchedule: (courseId: string, updated: { time: string; room: string; status: ClassStatusType; dayIndex?: number }) => void;
  addCourseAnnouncement: (courseId: string, title: string, content: string) => void;
  editCourseAnnouncement: (courseId: string, annId: string, title: string, content: string) => void;
  deleteCourseAnnouncement: (courseId: string, annId: string) => void;
  // Attendance (PJ)
  updateStudentAttendance: (studentId: string, status: AttendanceStatus) => void;
  // Presentation (PJ)
  addPresentationGroup: (payload: { groupName: string; courseName: string; topic: string; dateLabel: string; members: string[] }) => void;
  updatePresentationGroup: (id: string, updated: Partial<PresentationGroup>) => void;
  // Materials
  toggleSaveMaterial: (materialId: string) => void;
  incrementDownloadMaterial: (materialId: string) => void;
  addDiscussionComment: (materialId: string, text: string) => void;
  addNewMaterial: (payload: { title: string; courseName: string; category: 'Catatan' | 'Ringkasan' | 'Flashcard'; description: string; previewText: string }) => void;
  // Groups & Consultations
  toggleInviteCandidate: (candidateId: string, candidateName: string) => void;
  bookConsultation: (payload: { lecturer: LecturerItem; dateLabel: string; timeSlot: string; type: string; topic: string }) => void;
  // Notifications
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  // Reset demo
  resetDemoData: () => void;
}

const defaultPersistedState: PersistedState = {
  userRole: 'mahasiswa',
  userProfile: INITIAL_USER_PROFILE,
  courses: INITIAL_COURSES,
  assignments: INITIAL_ASSIGNMENTS,
  students: INITIAL_STUDENTS,
  presentations: INITIAL_PRESENTATIONS,
  materials: INITIAL_MATERIALS,
  savedMaterialIds: ['mat-1'],
  invitedCandidateIds: ['cand-1'],
  consultations: INITIAL_CONSULTATIONS,
  notifications: INITIAL_NOTIFICATIONS,
};

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultPersistedState;
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      return { ...defaultPersistedState, ...parsed };
    } catch {
      return defaultPersistedState;
    }
  });

  const [activeTab, setActiveTab] = useState<MainTab>('beranda');
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(0);
  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const showToast = (message: string, type: 'success' | 'info' = 'success') => {
    const id = Date.now();
    setToast({ id, message, type });
    window.setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev));
    }, 3200);
  };

  const unreadCount = useMemo(
    () => state.notifications.filter((n) => !n.isRead).length,
    [state.notifications]
  );

  const switchRole = (role: UserRole) => {
    setState((prev) => ({ ...prev, userRole: role }));
    showToast(
      role === 'pj'
        ? 'Berhasil beralih ke akun PJ Mata Kuliah. Fitur Khusus PJ aktif di Beranda.'
        : 'Berhasil beralih ke akun Mahasiswa reguler.'
    );
  };

  const updateProfile = (updated: Partial<UserProfile>) => {
    setState((prev) => ({
      ...prev,
      userProfile: { ...prev.userProfile, ...updated },
    }));
    showToast('Profil mahasiswa berhasil diperbarui.');
  };

  const updateAssignmentStatus = (id: string, status: AssignmentStatus) => {
    setState((prev) => ({
      ...prev,
      assignments: prev.assignments.map((a) => (a.id === id ? { ...a, status } : a)),
    }));
    showToast(`Status tugas diubah menjadi "${status}".`);
  };

  const addAssignment = (payload: {
    title: string;
    courseId: string;
    deadlineLabel: string;
    deadlineFull: string;
    description: string;
    notes: string;
  }) => {
    const course = state.courses.find((c) => c.id === payload.courseId) || state.courses[0];
    const newTask: AssignmentItem = {
      id: `task-${Date.now()}`,
      title: payload.title.startsWith('Tugas') ? payload.title : `Tugas: ${payload.title}`,
      courseId: course.id,
      courseName: course.name,
      deadlineLabel: payload.deadlineLabel,
      deadlineFull: payload.deadlineFull,
      description: payload.description,
      status: 'Belum Dikerjakan',
      notes: payload.notes || 'Unggah berkas tepat waktu sesuai instruksi PJ.',
      submittedCount: 0,
      totalStudents: state.students.length * 4,
    };

    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      category: 'tugas',
      title: 'Tugas Baru',
      message: `${newTask.title} (${course.name}) memiliki deadline pada ${payload.deadlineLabel}.`,
      timeLabel: 'Baru saja',
      isRead: false,
      targetTab: 'beranda',
    };

    setState((prev) => ({
      ...prev,
      assignments: [newTask, ...prev.assignments],
      notifications: [newNotif, ...prev.notifications],
    }));
    showToast('Tugas baru ditambahkan ke Beranda & Notifikasi kelas.');
  };

  const updateAssignment = (id: string, updated: Partial<AssignmentItem>) => {
    setState((prev) => ({
      ...prev,
      assignments: prev.assignments.map((a) => (a.id === id ? { ...a, ...updated } : a)),
    }));
    showToast('Informasi tugas berhasil diperbarui.');
  };

  const updateCourseSchedule = (
    courseId: string,
    updated: { time: string; room: string; status: ClassStatusType; dayIndex?: number }
  ) => {
    const targetCourse = state.courses.find((c) => c.id === courseId);
    const notif: NotificationItem = {
      id: `notif-${Date.now()}`,
      category: 'pengumuman',
      title: 'Pembaruan Jadwal Kelas',
      message: `${targetCourse?.name ?? 'Mata Kuliah'} diperbarui: ${updated.time} • ${updated.room} (${updated.status}).`,
      timeLabel: 'Baru saja',
      isRead: false,
      targetTab: 'beranda',
    };

    setState((prev) => ({
      ...prev,
      courses: prev.courses.map((c) => (c.id === courseId ? { ...c, ...updated } : c)),
      notifications: [notif, ...prev.notifications],
    }));
    showToast('Jadwal kelas berhasil diperbarui.');
  };

  const addCourseAnnouncement = (courseId: string, title: string, content: string) => {
    const course = state.courses.find((c) => c.id === courseId);
    const newAnn = {
      id: `ann-${Date.now()}`,
      title,
      content,
      date: 'Baru saja',
      author: `PJ Kelas (${state.userProfile.name})`,
    };
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      category: 'pengumuman',
      title: 'Pengumuman Kelas',
      message: `[${course?.name ?? 'Kelas'}] ${title}: ${content}`,
      timeLabel: 'Baru saja',
      isRead: false,
      targetTab: 'notifikasi',
    };
    setState((prev) => ({
      ...prev,
      courses: prev.courses.map((c) =>
        c.id === courseId ? { ...c, announcements: [newAnn, ...c.announcements] } : c
      ),
      notifications: [newNotif, ...prev.notifications],
    }));
    showToast('Pengumuman kelas dikirim ke notifikasi mahasiswa.');
  };

  const editCourseAnnouncement = (courseId: string, annId: string, title: string, content: string) => {
    setState((prev) => ({
      ...prev,
      courses: prev.courses.map((c) =>
        c.id === courseId
          ? {
              ...c,
              announcements: c.announcements.map((a) =>
                a.id === annId ? { ...a, title, content, date: 'Diedit barusan' } : a
              ),
            }
          : c
      ),
    }));
    showToast('Pengumuman berhasil diperbarui.');
  };

  const deleteCourseAnnouncement = (courseId: string, annId: string) => {
    setState((prev) => ({
      ...prev,
      courses: prev.courses.map((c) =>
        c.id === courseId
          ? { ...c, announcements: c.announcements.filter((a) => a.id !== annId) }
          : c
      ),
    }));
    showToast('Pengumuman dihapus.');
  };

  const updateStudentAttendance = (studentId: string, status: AttendanceStatus) => {
    setState((prev) => ({
      ...prev,
      students: prev.students.map((s) => {
        if (s.id !== studentId) return s;
        // Adjust percentage realistically around baseline 13 meetings
        const baseAttended = Math.round((s.attendanceRate / 100) * 12);
        const delta = status === 'Hadir' ? 1 : 0;
        const newRate = Math.min(100, Math.max(60, Math.round(((baseAttended + delta) / 13) * 100)));
        return { ...s, attendanceStatus: status, attendanceRate: newRate };
      }),
    }));
    showToast('Rekap presensi diperbarui.');
  };

  const addPresentationGroup = (payload: {
    groupName: string;
    courseName: string;
    topic: string;
    dateLabel: string;
    members: string[];
  }) => {
    const newGroup: PresentationGroup = {
      id: `pres-${Date.now()}`,
      groupName: payload.groupName,
      order: state.presentations.length + 1,
      courseName: payload.courseName,
      topic: payload.topic,
      dateLabel: payload.dateLabel,
      members: payload.members,
      status: 'Terjadwal',
    };
    setState((prev) => ({
      ...prev,
      presentations: [...prev.presentations, newGroup],
    }));
    showToast('Kelompok presentasi baru ditambahkan.');
  };

  const updatePresentationGroup = (id: string, updated: Partial<PresentationGroup>) => {
    setState((prev) => ({
      ...prev,
      presentations: prev.presentations.map((p) => (p.id === id ? { ...p, ...updated } : p)),
    }));
    showToast('Jadwal giliran presentasi diperbarui.');
  };

  const toggleSaveMaterial = (materialId: string) => {
    const exists = state.savedMaterialIds.includes(materialId);
    setState((prev) => ({
      ...prev,
      savedMaterialIds: exists
        ? prev.savedMaterialIds.filter((id) => id !== materialId)
        : [materialId, ...prev.savedMaterialIds],
    }));
    showToast(exists ? 'Materi dihapus dari daftar tersimpan.' : 'Materi disimpan ke profil kamu.');
  };

  const incrementDownloadMaterial = (materialId: string) => {
    setState((prev) => ({
      ...prev,
      materials: prev.materials.map((m) =>
        m.id === materialId ? { ...m, downloads: m.downloads + 1 } : m
      ),
    }));
    showToast('Materi berhasil diunduh ke perangkat.');
  };

  const addDiscussionComment = (materialId: string, text: string) => {
    if (!text.trim()) return;
    setState((prev) => ({
      ...prev,
      materials: prev.materials.map((m) => {
        if (m.id !== materialId) return m;
        const newComment = {
          id: `cmt-${Date.now()}`,
          author: prev.userProfile.name,
          timeAgo: 'Baru saja',
          text: text.trim(),
        };
        return {
          ...m,
          discussionReplyCount: (m.discussionReplyCount || 0) + 1,
          discussionLatest: 'Baru saja',
          comments: [...(m.comments || []), newComment],
        };
      }),
    }));
    showToast('Tanggapan diskusi berhasil dikirim.');
  };

  const addNewMaterial = (payload: {
    title: string;
    courseName: string;
    category: 'Catatan' | 'Ringkasan' | 'Flashcard';
    description: string;
    previewText: string;
  }) => {
    const newMat: MaterialItem = {
      id: `mat-${Date.now()}`,
      title: payload.title,
      courseName: payload.courseName,
      uploader: state.userProfile.name,
      category: payload.category,
      downloads: 1,
      viewsLabel: '1',
      viewsCount: 1,
      description: payload.description,
      fileInfo: payload.category === 'Flashcard' ? 'Deck Interaktif • 4 Kartu' : 'PDF • 1,2 MB • 6 Halaman',
      previewText: payload.previewText,
      flashcards:
        payload.category === 'Flashcard'
          ? [
              {
                id: 'fc-custom-1',
                question: `Ringkasan inti dari ${payload.title}?`,
                answer: payload.previewText || payload.description,
              },
            ]
          : undefined,
    };
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      category: 'materi',
      title: 'Materi Baru',
      message: `${state.userProfile.name} mengunggah ${payload.category.toLowerCase()} "${payload.title}".`,
      timeLabel: 'Baru saja',
      isRead: false,
      targetTab: 'materi',
    };
    setState((prev) => ({
      ...prev,
      materials: [newMat, ...prev.materials],
      notifications: [newNotif, ...prev.notifications],
    }));
    showToast('Materi berhasil dibagikan ke Peer Study Exchange!');
  };

  const toggleInviteCandidate = (candidateId: string, candidateName: string) => {
    const exists = state.invitedCandidateIds.includes(candidateId);
    setState((prev) => ({
      ...prev,
      invitedCandidateIds: exists
        ? prev.invitedCandidateIds.filter((id) => id !== candidateId)
        : [...prev.invitedCandidateIds, candidateId],
    }));
    showToast(
      exists
        ? `Undangan untuk ${candidateName} dibatalkan.`
        : `Undangan kelompok dikirim ke ${candidateName}!`
    );
  };

  const bookConsultation = (payload: {
    lecturer: LecturerItem;
    dateLabel: string;
    timeSlot: string;
    type: string;
    topic: string;
  }) => {
    const newBooking: ConsultationAgenda = {
      id: `cons-${Date.now()}`,
      lecturerId: payload.lecturer.id,
      lecturerName: payload.lecturer.name,
      dateLabel: `${payload.dateLabel} 2026`,
      timeSlot: payload.timeSlot,
      type: payload.type,
      topic: payload.topic,
      status: 'Terjadwal',
    };
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      category: 'bimbingan',
      title: 'Booking Bimbingan Terkonfirmasi',
      message: `Jadwal ${payload.type} bersama ${payload.lecturer.name} pada ${payload.dateLabel} (${payload.timeSlot}).`,
      timeLabel: 'Baru saja',
      isRead: false,
      targetTab: 'grup',
    };
    setState((prev) => ({
      ...prev,
      consultations: [newBooking, ...prev.consultations],
      notifications: [newNotif, ...prev.notifications],
    }));
    showToast('Booking bimbingan dosen berhasil dikonfirmasi!');
  };

  const markNotificationRead = (id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, isRead: true } : n)),
    }));
  };

  const markAllNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, isRead: true })),
    }));
    showToast('Semua notifikasi ditandai sudah dibaca.');
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(defaultPersistedState);
    setSelectedDayIndex(0);
    showToast('Data simulasi dikembalikan ke pengaturan awal.');
  };

  return (
    <AppContext.Provider
      value={{
        ...state,
        activeTab,
        setActiveTab,
        selectedDayIndex,
        setSelectedDayIndex,
        lecturers: INITIAL_LECTURERS,
        groupCandidates: INITIAL_GROUP_CANDIDATES,
        unreadCount,
        toast,
        showToast,
        switchRole,
        updateProfile,
        updateAssignmentStatus,
        addAssignment,
        updateAssignment,
        updateCourseSchedule,
        addCourseAnnouncement,
        editCourseAnnouncement,
        deleteCourseAnnouncement,
        updateStudentAttendance,
        addPresentationGroup,
        updatePresentationGroup,
        toggleSaveMaterial,
        incrementDownloadMaterial,
        addDiscussionComment,
        addNewMaterial,
        toggleInviteCandidate,
        bookConsultation,
        markNotificationRead,
        markAllNotificationsRead,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
