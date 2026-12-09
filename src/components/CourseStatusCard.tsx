import React from 'react';
import { ChevronRight } from 'lucide-react';
import { CourseItem } from '../types';

interface CourseStatusCardProps {
  course: CourseItem;
  onClick: () => void;
}

export const CourseStatusCard: React.FC<CourseStatusCardProps> = ({ course, onClick }) => {
  const statusStyles = {
    'On Time': {
      bg: 'bg-[#477A35]',
      text: 'text-[#FFFDF5]',
      dot: 'bg-[#F5E99A]',
    },
    'Pindah Ruang': {
      bg: 'bg-[#F5E99A]',
      text: 'text-[#173F20]',
      dot: 'bg-[#173F20]',
    },
    Daring: {
      bg: 'bg-[#173F20]',
      text: 'text-[#FFFDF5]',
      dot: 'bg-[#A8B98A]',
    },
    Reschedule: {
      bg: 'bg-[#D64545]',
      text: 'text-[#FFFDF5]',
      dot: 'bg-[#FFFDF5]',
    },
  }[course.status];

  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full text-left bg-[#FFFDF5] rounded-[22px] p-4 soft-card-shadow border border-[#173F20]/15 hover:border-[#477A35] active:scale-[0.99] transition-all flex items-center justify-between gap-3"
    >
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="text-[12px] font-bold text-[#477A35]">Status Kelas</span>
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold whitespace-nowrap ${statusStyles.bg} ${statusStyles.text}`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${statusStyles.dot}`} aria-hidden="true" />
            {course.status}
          </span>
        </div>
        <h3 className="text-[17px] font-extrabold text-[#173F20] leading-snug truncate">
          {course.name}
        </h3>
        <p className="text-[13px] font-medium text-[#263326] mt-0.5 tabular-nums truncate">
          {course.dayLabel}, {course.time} • {course.room}
        </p>
      </div>
      <div className="w-9 h-9 rounded-full bg-[#FBF7E9] border border-[#173F20]/12 flex items-center justify-center text-[#173F20] shrink-0">
        <ChevronRight className="w-5 h-5" />
      </div>
    </button>
  );
};
