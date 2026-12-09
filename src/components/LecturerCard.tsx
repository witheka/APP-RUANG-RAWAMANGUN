import React from 'react';
import { CalendarClock } from 'lucide-react';
import { LecturerItem } from '../types';
import { LecturerAvatarIllustration } from './Illustrations';

interface LecturerCardProps {
  lecturer: LecturerItem;
  onSelectSchedule: (lecturer: LecturerItem) => void;
}

export const LecturerCard: React.FC<LecturerCardProps> = ({ lecturer, onSelectSchedule }) => {
  return (
    <div className="bg-[#FFFDF5] rounded-[22px] p-4 soft-card-shadow border border-[#173F20]/8">
      <div className="flex items-center gap-3.5">
        <LecturerAvatarIllustration
          variant={lecturer.avatarVariant}
          className="w-14 h-14 shrink-0 rounded-full"
        />
        <div className="min-w-0 flex-1">
          <h3 className="text-[16px] font-bold text-[#173F20] truncate">{lecturer.name}</h3>
          <p className="text-[13px] font-medium text-[#477A35] truncate">{lecturer.field}</p>
          <div className="flex items-center gap-1.5 text-[12px] text-[#4C5C4A] mt-1 tabular-nums">
            <CalendarClock className="w-3.5 h-3.5 text-[#477A35] shrink-0" />
            <span className="truncate">{lecturer.nextSchedule}</span>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onSelectSchedule(lecturer)}
        className="mt-3.5 w-full min-h-[44px] rounded-2xl bg-[#F5E99A] hover:bg-[#EFE080] text-[#173F20] font-bold text-[13px] flex items-center justify-center gap-1.5 transition-colors active:scale-[0.99]"
      >
        <span>Pilih Jadwal →</span>
      </button>
    </div>
  );
};
