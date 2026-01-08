
import React from 'react';
import { Language } from '../i18n';
import ClockIcon from './icons/ClockIcon';
import LocationIcon from './icons/LocationIcon';
import PhoneIcon from './icons/PhoneIcon';
import SunIcon from './icons/SunIcon';
import MoonIcon from './icons/MoonIcon';

interface HeaderProps {
  language: Language;
  onToggleLanguage: () => void;
  t: (key: string) => string;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const Header: React.FC<HeaderProps> = ({ onToggleLanguage, t, theme, onToggleTheme }) => {
  return (
    <header className="p-4 text-center relative">
      <h1 className="text-3xl font-bold text-primary">Ciao Cacao</h1>
      <p className="mt-2 text-sm text-gray-600 dark:text-gray-300 max-w-xs mx-auto whitespace-pre-line">{t('foodDescription')}</p>
      <div className="mt-2 space-y-1 text-gray-500 dark:text-gray-400 text-sm">
        <div className="flex items-center justify-center gap-2">
          <ClockIcon />
          <span>{t('workingHours')}</span>
        </div>
        <div className="flex items-center justify-center gap-2">
          <LocationIcon />
          <span>{t('address')}</span>
        </div>
        <div className="flex items-center justify-center gap-2">
          <PhoneIcon />
          <a href={`tel:${t('phone')}`} className="hover:text-primary transition-colors">{t('phone')}</a>
        </div>
      </div>
      <div className="absolute top-4 flex items-center gap-2 end-4">
        <button
          onClick={onToggleTheme}
          className="text-primary font-bold py-1 px-3 border border-primary rounded-md text-sm hover:bg-primary/10 transition-colors"
          aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
        >
          {theme === 'light' ? <MoonIcon /> : <SunIcon />}
        </button>
        <button 
          onClick={onToggleLanguage}
          className="text-primary font-bold py-1 px-3 border border-primary rounded-md text-sm hover:bg-primary/10 transition-colors"
        >
          {t('language')}
        </button>
      </div>
    </header>
  );
};

export default Header;
