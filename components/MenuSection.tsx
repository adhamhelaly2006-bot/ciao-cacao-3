
import React from 'react';
import { MenuCategory, MenuItem } from '../types';
import MenuItemCard from './MenuItemCard';
import { Language } from '../i18n';

interface MenuSectionProps {
  category: MenuCategory;
  onItemSelect: (item: MenuItem) => void;
  language: Language;
  t: (key: string, vars?: any) => string;
}

const MenuSection: React.FC<MenuSectionProps> = ({ category, onItemSelect, language, t }) => {
  return (
    <section id={category.id} className="py-6">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4">{category.name[language]}</h2>
      <div className="divide-y divide-gray-200 dark:divide-gray-700">
        {category.items.map((item) => (
          <MenuItemCard key={item.id} item={item} onItemSelect={onItemSelect} language={language} t={t} />
        ))}
      </div>
    </section>
  );
};

export default MenuSection;
