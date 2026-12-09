import React from 'react';

interface AcademicCardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  subtitle?: string;
  tone?: 'sage' | 'yellow';
  onClick: () => void;
}

export const AcademicCard: React.FC<AcademicCardProps> = ({
  icon,
  title,
  value,
  subtitle,
  tone = 'sage',
  onClick,
}) => {
  const bgClass =
    tone === 'yellow'
      ? 'bg-[#F5E99A]/70 hover:bg-[#F5E99A]/90 border-[#173F20]/10'
      : 'bg-[#E2EAD3] hover:bg-[#D7E2C3] border-[#477A35]/15';

  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full text-left rounded-[22px] p-4 border soft-card-shadow active:scale-[0.98] transition-all flex flex-col justify-between min-h-[112px] ${bgClass}`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="w-9 h-9 rounded-xl bg-[#FFFDF5] text-[#173F20] flex items-center justify-center shrink-0">
          {icon}
        </div>
        {subtitle && (
          <span className="text-[11px] font-medium text-[#4C5C4A] truncate">{subtitle}</span>
        )}
      </div>
      <div className="mt-3">
        <p className="text-[12px] font-semibold text-[#263326]/80 leading-tight">{title}</p>
        <p className="text-[22px] font-extrabold text-[#173F20] mt-0.5 tabular-nums leading-tight">
          {value}
        </p>
      </div>
    </button>
  );
};
