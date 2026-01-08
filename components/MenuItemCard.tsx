
import React from 'react';
import { MenuItem } from '../types';
import { Language } from '../i18n';

interface MenuItemCardProps {
  item: MenuItem;
  onItemSelect: (item: MenuItem) => void;
  language: Language;
  t: (key: string, vars?: any) => string;
}

const MenuItemCard: React.FC<MenuItemCardProps> = ({ item, onItemSelect, language, t }) => {
  return (
    <div className="py-4">
      <div className="flex items-end">
        <h3 className="font-bold text-gray-800 dark:text-gray-100 text-lg">{item.name[language]}</h3>
        <span className="flex-grow border-b-2 border-dotted border-gray-300 dark:border-gray-600 mx-4 mb-1"></span>
        <p className="font-bold text-primary text-xl whitespace-nowrap">{item.price} {t('currency')}</p>
      </div>
      {item.description && (
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{item.description[language]}</p>
      )}
      <div className="flex justify-end mt-2">
        <button
          onClick={() => onItemSelect(item)}
          className="bg-primary text-white font-bold py-1.5 px-8 rounded-md shadow-md hover:bg-green-800 transition-colors"
          aria-label={t('addToCartLabel', { itemName: item.name[language] })}
        >
          {t('add')}
        </button>
      </div>
    </div>
  );
};

export default MenuItemCard;
