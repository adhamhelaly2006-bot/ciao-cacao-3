
import React, { useState, useEffect } from 'react';
import { MenuItem } from '../types';
import CloseIcon from './icons/CloseIcon';
import PlusIcon from './icons/PlusIcon';
import MinusIcon from './icons/MinusIcon';
import { Language } from '../i18n';

interface AddItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: MenuItem | null;
  onAddToCart: (item: MenuItem, quantity: number) => void;
  language: Language;
  t: (key: string, vars?: any) => string;
}

const AddItemModal: React.FC<AddItemModalProps> = ({ isOpen, onClose, item, onAddToCart, language, t }) => {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (isOpen) {
      setQuantity(1); // Reset quantity each time modal opens
    }
  }, [isOpen]);

  if (!isOpen || !item) {
    return null;
  }

  const handleIncrement = () => setQuantity(q => q + 1);
  const handleDecrement = () => setQuantity(q => (q > 1 ? q - 1 : 1));

  const handleAddToCartClick = () => {
    onAddToCart(item, quantity);
    onClose();
  };

  const totalPrice = item.price * quantity;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div
        className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-11/12 max-w-md flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between p-4 border-b dark:border-gray-700">
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">{item.name[language]}</h2>
          <button onClick={onClose} className="text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200" aria-label={t('close')}>
            <CloseIcon />
          </button>
        </header>

        <main className="p-6 space-y-4">
          {item.description && (
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">{item.description[language]}</p>
          )}
          <div className="flex items-end">
            <span className="font-bold text-gray-800 dark:text-gray-100 whitespace-nowrap">{item.name[language]}</span>
            <span className="flex-grow border-b border-dotted border-gray-400 dark:border-gray-600 mx-2 mb-1"></span>
            <span className="font-bold text-gray-800 dark:text-gray-100">{item.price} {t('currency')}</span>
          </div>

          <div className="flex items-center justify-between pt-4">
            <button
              onClick={handleAddToCartClick}
              className="bg-primary text-white font-bold py-3 px-6 rounded-lg hover:bg-green-800 transition-colors"
            >
              <span>{t('addToCartButton', { totalPrice })}</span>
            </button>
            <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-md">
                <button onClick={handleIncrement} className="p-3 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-l-md border-r border-gray-300 dark:border-gray-600">
                    <PlusIcon />
                </button>
                <span className="px-6 font-bold text-lg w-16 text-center text-gray-800 dark:text-gray-100">{quantity}</span>
                <button onClick={handleDecrement} className="p-3 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-r-md">
                    <MinusIcon />
                </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AddItemModal;
