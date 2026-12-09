import React from 'react';

interface CategoryFilterProps<T extends string> {
  categories: T[];
  activeCategory: T;
  onSelect: (category: T) => void;
}

export function CategoryFilter<T extends string>({
  categories,
  activeCategory,
  onSelect,
}: CategoryFilterProps<T>) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
      {categories.map((cat) => {
        const isActive = cat === activeCategory;
        return (
          <button
            key={cat}
            type="button"
            onClick={() => onSelect(cat)}
            className={`min-h-[40px] px-4 rounded-full text-[13px] font-semibold whitespace-nowrap shrink-0 transition-all ${
              isActive
                ? 'bg-[#173F20] text-[#FFFDF5] shadow-xs'
                : 'bg-[#FFFDF5] text-[#263326] border border-[#173F20]/10 hover:border-[#477A35]/40'
            }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}
