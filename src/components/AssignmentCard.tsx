import React from 'react';
import { ChevronRight, Megaphone } from 'lucide-react';
import { AssignmentItem } from '../types';

interface AssignmentCardProps {
  assignment: AssignmentItem;
  onClick: () => void;
}

export const AssignmentCard: React.FC<AssignmentCardProps> = ({ assignment, onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full text-left bg-[#DCE6CA] hover:bg-[#D2DFBC] rounded-[22px] p-4 soft-card-shadow border border-[#477A35]/15 active:scale-[0.99] transition-all flex items-center gap-3.5"
    >
      <div className="w-11 h-11 rounded-2xl bg-[#FFFDF5] text-[#173F20] flex items-center justify-center shrink-0">
        <Megaphone className="w-5 h-5" strokeWidth={2.1} />
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="text-[15px] font-bold text-[#173F20] leading-snug truncate">
          {assignment.title}
        </h3>
        <p className="text-[13px] text-[#263326]/85 mt-0.5 tabular-nums truncate">
          Deadline: <span className="font-semibold">{assignment.deadlineLabel}</span>
        </p>
      </div>
      <div className="w-8 h-8 rounded-full bg-[#FFFDF5]/70 flex items-center justify-center text-[#173F20] shrink-0">
        <ChevronRight className="w-5 h-5" />
      </div>
    </button>
  );
};
