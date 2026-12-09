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
      bg: 'bg-[#E2F0DB]',
      text: 'text-[#173F20]',
      dot: 'bg-[#477A35]',
    },
    'Pindah Ruang': {
      bg: 'bg-[#F5E99A]',
      text: 'text-[#173F20]',
      dot: 'bg-[#9C7A14]',
    },
    Daring: {
      bg: 'bg-[#E3EDF2]',
      text: 'text-[#1D4052]',
      dot: 'bg-[#2E7496]',
    },
    Reschedule: {
      bg: 'bg-[#F9E2DC]',
      text: 'text-[#6D2316]',
      dot: 'bg-[#C44536]',
    },
  }[course.status];

  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full text-left bg-[#FFFDF5] rounded-[22px] p-4 soft-card-shadow border border-[#173F20]/8 hover:border-[#477A35]/35 active:scale-[0.99] transition-all flex items-center justify-between gap-3"
    >
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="text-[12px] font-semibold text-[#5A6B58]">Status Kelas</span>
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold whitespace-nowrap ${statusStyles.bg} ${statusStyles.text}`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${statusStyles.dot}`} aria-hidden="true" />
            {course.status}
          </span>
        </div>
        <h3 className="text-[17px] font-bold text-[#173F20] leading-snug truncate">
          {course.name}
        </h3>
        <p className="text-[13px] text-[#4C5C4A] mt-0.5 tabular-nums truncate">
          {course.dayLabel}, {course.time} • {course.room}
        </p>
      </div>
      <div className="w-9 h-9 rounded-full bg-[#FBF7E9] flex items-center justify-center text-[#173F20] shrink-0">
        <ChevronRight className="w-5 h-5" />
      </div>
    </button>
  );
};
