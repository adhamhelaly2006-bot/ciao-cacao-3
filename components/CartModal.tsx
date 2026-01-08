
import React, { useMemo } from 'react';
import { MenuItem, CartItem } from '../types';
import CloseIcon from './icons/CloseIcon';
import TrashIcon from './icons/TrashIcon';
import SendIcon from './icons/SendIcon';
import { Language } from '../i18n';

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: MenuItem[];
  onRemoveItem: (itemId: string) => void;
  onPlaceOrder: () => void;
  language: Language;
  t: (key: string, vars?: any) => string;
}

const CartModal: React.FC<CartModalProps> = ({ isOpen, onClose, cart, onRemoveItem, onPlaceOrder, language, t }) => {
  const groupedCart = useMemo(() => {
    return cart.reduce((acc, item) => {
      const existingItem = acc.find((i) => i.id === item.id);
      if (existingItem) {
        existingItem.quantity++;
      } else {
        acc.push({ ...item, quantity: 1 });
      }
      return acc;
    }, [] as CartItem[]);
  }, [cart]);

  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);
  
  if (!isOpen) {
    return null;
  }

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onPlaceOrder();
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div 
        className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-11/12 max-w-md flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between p-4 border-b dark:border-gray-700">
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">{t('myOrder')}</h2>
          <button onClick={onClose} className="text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200" aria-label={t('close')}>
            <CloseIcon />
          </button>
        </header>

        <main className="p-4 overflow-y-auto">
          {groupedCart.length === 0 ? (
            <p className="text-center text-gray-500 dark:text-gray-400">{t('emptyCart')}</p>
          ) : (
            <div className="space-y-3">
              {groupedCart.map(item => (
                <div key={item.id} className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-gray-700 dark:text-gray-200">{item.name[language]} <span className="text-sm font-normal text-gray-500 dark:text-gray-400">x{item.quantity}</span></p>
                  </div>
                  <div className="flex items-center">
                    <p className="text-gray-600 dark:text-gray-300 font-semibold ltr:ml-4 rtl:mr-4">{item.price * item.quantity} {t('currency')}</p>
                    <button onClick={() => onRemoveItem(item.id)} className="text-red-500 hover:text-red-700" aria-label={t('removeItemLabel', { itemName: item.name[language] })}>
                      <TrashIcon />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="border-t dark:border-gray-700 my-4"></div>

          <div className="flex justify-between items-center font-bold text-lg text-gray-800 dark:text-gray-100">
            <span>{t('total')}</span>
            <span>{totalPrice.toFixed(2)} {t('currency')}</span>
          </div>

          <form className="mt-6 space-y-4" onSubmit={handleFormSubmit}>
            <input
              type="text"
              placeholder={t('namePlaceholder')}
              required
              className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent bg-transparent dark:text-gray-200 dark:placeholder-gray-400"
            />
            <input
              type="number"
              placeholder={t('tablePlaceholder')}
              required
              className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent bg-transparent dark:text-gray-200 dark:placeholder-gray-400"
            />
            <textarea
              placeholder={t('messagePlaceholder')}
              rows={3}
              className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent bg-transparent dark:text-gray-200 dark:placeholder-gray-400"
            ></textarea>
            
            <button
              type="submit"
              disabled={cart.length === 0}
              className="w-full bg-primary text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 hover:bg-green-800 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              <SendIcon language={language}/>
              <span>{t('sendOrder')}</span>
            </button>
          </form>
        </main>
      </div>
    </div>
  );
};

export default CartModal;
