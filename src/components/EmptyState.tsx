import React from 'react';
import { Leaf } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  actionLabel,
  onAction,
}) => {
  return (
    <div className="bg-[#FFFDF5] rounded-[24px] p-6 text-center border border-[#173F20]/14 soft-card-shadow">
      <div className="w-12 h-12 rounded-2xl bg-[#A8B98A] text-[#173F20] flex items-center justify-center mx-auto mb-3">
        <Leaf className="w-6 h-6" />
      </div>
      <h3 className="text-[15px] font-extrabold text-[#173F20]">{title}</h3>
      <p className="text-[13px] text-[#263326]/85 mt-1 leading-relaxed">{description}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-4 min-h-[42px] px-5 rounded-2xl bg-[#173F20] text-[#FFFDF5] text-[13px] font-bold hover:bg-[#102E16] transition-colors"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
};
