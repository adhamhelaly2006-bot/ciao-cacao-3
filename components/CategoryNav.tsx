
import React from 'react';
import { MenuCategory } from '../types';
import { Language } from '../i18n';

interface CategoryNavProps {
  categories: MenuCategory[];
  activeCategory: string;
  onCategoryClick: (categoryId: string) => void;
  navLinkRefs: React.MutableRefObject<Record<string, HTMLButtonElement | null>>;
  navContainerRef: React.RefObject<HTMLDivElement>;
  language: Language;
}

const CategoryNav: React.FC<CategoryNavProps> = ({ categories, activeCategory, onCategoryClick, navLinkRefs, navContainerRef, language }) => {
  return (
    <nav ref={navContainerRef} className="sticky top-0 z-10 bg-[#f8f9fa] dark:bg-slate-800 shadow-sm dark:shadow-md dark:shadow-slate-700/50">
      <div className="flex space-x-4 overflow-x-auto p-4 no-scrollbar">
        {categories.map((category) => (
          <button
            key={category.id}
            ref={(el) => (navLinkRefs.current[category.id] = el)}
            onClick={() => onCategoryClick(category.id)}
            className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-bold transition-colors duration-300 ${
              activeCategory === category.id
                ? 'bg-primary text-white'
                : 'bg-white dark:bg-slate-700 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-600'
            }`}
          >
            {category.name[language]}
          </button>
        ))}
      </div>
    </nav>
  );
};

export default CategoryNav;
