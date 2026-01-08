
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
    <nav ref={navContainerRef} className="sticky top-0 z-10 bg-[#f8f9fa] shadow-sm">
      <div className="flex space-x-4 overflow-x-auto p-4 no-scrollbar">
        {categories.map((category) => (
          <button
            key={category.id}
            ref={(el) => (navLinkRefs.current[category.id] = el)}
            onClick={() => onCategoryClick(category.id)}
            className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-bold transition-colors duration-300 ${
              activeCategory === category.id
                ? 'bg-primary text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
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
