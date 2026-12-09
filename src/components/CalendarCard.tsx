import React from 'react';
import { CourseItem } from '../types';

interface CalendarCardProps {
  courses: CourseItem[];
  selectedDayIndex: number;
  onSelectDay: (dayIndex: number) => void;
  onViewAll: () => void;
}

export const CalendarCard: React.FC<CalendarCardProps> = ({
  courses,
  selectedDayIndex,
  onSelectDay,
  onViewAll,
}) => {
  return (
    <section aria-labelledby="kalender-silabus-heading">
      <div className="flex items-center justify-between mb-2.5">
        <h2 id="kalender-silabus-heading" className="text-[16px] font-extrabold text-[#173F20]">
          Kalender Silabus
        </h2>
        <button
          type="button"
          onClick={onViewAll}
          className="text-[13px] font-bold text-[#477A35] hover:text-[#173F20] py-1 px-1.5 rounded-lg transition-colors whitespace-nowrap"
        >
          Lihat Semua →
        </button>
      </div>

      <div className="grid grid-cols-5 gap-2">
        {courses.map((course, index) => {
          const isSelected = index === selectedDayIndex;
          const shortDay = course.dayLabel.slice(0, 3);
          return (
            <button
              key={course.id}
              type="button"
              onClick={() => onSelectDay(index)}
              aria-pressed={isSelected}
              className={`min-h-[68px] rounded-[18px] py-2.5 px-1 flex flex-col items-center justify-center gap-1 transition-all ${
                isSelected
                  ? 'bg-[#F5E99A] border-2 border-[#173F20] text-[#173F20] shadow-xs scale-[1.02]'
                  : 'bg-[#FFFDF5] border border-[#173F20]/14 text-[#263326] hover:border-[#477A35]'
              }`}
            >
              <span className="text-[11px] font-bold leading-none">{shortDay}</span>
              <span className="text-[17px] font-extrabold leading-none tabular-nums text-[#173F20]">
                {course.dateNum}
              </span>
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  isSelected ? 'bg-[#173F20]' : 'bg-[#A8B98A]'
                }`}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>
    </section>
  );
};
