
import React from 'react';
import { MenuItem } from '../types';

interface FloatingCartProps {
  cart: MenuItem[];
  onViewCart: () => void;
  t: (key: string) => string;
}

const FloatingCart: React.FC<FloatingCartProps> = ({ cart, onViewCart, t }) => {
  if (cart.length === 0) {
    return null;
  }

  const totalItems = cart.length;
  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="fixed bottom-0 left-0 right-0 z-20 max-w-md mx-auto p-4">
       <div className="bg-primary text-white rounded-xl shadow-lg flex items-center justify-between p-4">
          <div>
            <span className="font-bold">{totalItems} {totalItems > 1 ? t('items') : t('item')}</span>
            <span className="mx-2">|</span>
            <span className="font-bold">{totalPrice.toFixed(2)} {t('currency')}</span>
          </div>
          <button 
            onClick={onViewCart}
            className="bg-white text-primary font-bold py-2 px-4 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {t('viewOrder')}
          </button>
       </div>
    </div>
  );
};

export default FloatingCart;
