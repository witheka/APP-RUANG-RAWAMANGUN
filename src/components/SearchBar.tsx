import React from 'react';
import { Search, X } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  placeholder = 'Cari materi, mata kuliah, pengunggah...',
}) => {
  return (
    <div className="relative flex items-center">
      <Search className="w-4 h-4 text-[#477A35] absolute left-3.5 pointer-events-none" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full h-11 pl-10 pr-10 rounded-2xl bg-[#FFFDF5] border border-[#173F20]/15 text-[14px] text-[#263326] placeholder:text-[#768574] focus:outline-none focus:border-[#173F20]"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          className="absolute right-1.5 min-w-[36px] min-h-[36px] rounded-full flex items-center justify-center text-[#5A6B58] hover:bg-[#FBF7E9]"
          aria-label="Hapus pencarian"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};
