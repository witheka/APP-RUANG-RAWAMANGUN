import React from 'react';
import {
  ChevronRight,
  Download,
  Eye,
  FileText,
  Layers,
  MessageCircle,
  NotebookPen,
} from 'lucide-react';
import { MaterialItem } from '../types';

interface MaterialCardProps {
  material: MaterialItem;
  isSaved?: boolean;
  onClick: () => void;
}

export const MaterialCard: React.FC<MaterialCardProps> = ({ material, isSaved, onClick }) => {
  const renderIcon = () => {
    if (material.isDiscussion || material.category === 'Diskusi') {
      return (
        <div className="w-11 h-11 rounded-2xl bg-[#F5E99A] text-[#173F20] flex items-center justify-center shrink-0">
          <MessageCircle className="w-5 h-5" strokeWidth={2.2} />
        </div>
      );
    }
    if (material.category === 'Flashcard') {
      return (
        <div className="w-11 h-11 rounded-2xl bg-[#A8B98A] text-[#173F20] flex items-center justify-center shrink-0">
          <Layers className="w-5 h-5" strokeWidth={2.2} />
        </div>
      );
    }
    if (material.category === 'Catatan') {
      return (
        <div className="w-11 h-11 rounded-2xl bg-[#477A35] text-[#FFFDF5] flex items-center justify-center shrink-0">
          <NotebookPen className="w-5 h-5" strokeWidth={2.2} />
        </div>
      );
    }
    return (
      <div className="w-11 h-11 rounded-2xl bg-[#477A35] text-[#FFFDF5] flex items-center justify-center shrink-0">
        <FileText className="w-5 h-5" strokeWidth={2.2} />
      </div>
    );
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full text-left bg-[#FFFDF5] rounded-[22px] p-4 soft-card-shadow border border-[#173F20]/14 hover:border-[#477A35] active:scale-[0.99] transition-all flex items-center gap-3.5"
    >
      {renderIcon()}

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold text-[#477A35] truncate">
            {material.courseName}
          </span>
          {isSaved && (
            <span className="text-[10px] font-bold text-[#173F20] bg-[#F5E99A] px-1.5 py-0.5 rounded-md shrink-0">
              Tersimpan
            </span>
          )}
        </div>

        <h3 className="text-[15px] font-extrabold text-[#173F20] leading-snug mt-0.5 line-clamp-2">
          {material.title}
        </h3>

        {material.isDiscussion ? (
          <p className="text-[12px] font-medium text-[#263326] mt-1 tabular-nums">
            {material.discussionReplyCount} jawaban • Terbaru: {material.discussionLatest}
          </p>
        ) : (
          <div className="flex items-center flex-wrap gap-x-3 gap-y-1 text-[12px] font-medium text-[#263326]/85 mt-1">
            <span>oleh {material.uploader}</span>
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Download className="w-3.5 h-3.5 text-[#477A35]" />
              {material.downloads}
            </span>
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Eye className="w-3.5 h-3.5 text-[#477A35]" />
              {material.viewsLabel}
            </span>
          </div>
        )}
      </div>

      <ChevronRight className="w-5 h-5 text-[#173F20] shrink-0" />
    </button>
  );
};
