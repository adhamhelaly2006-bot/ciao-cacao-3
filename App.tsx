
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { MenuCategory, MenuItem } from './types';
import { MENU_DATA } from './constants';
import { translations, Language } from './i18n';
import Header from './components/Header';
import CategoryNav from './components/CategoryNav';
import MenuSection from './components/MenuSection';
import FloatingCart from './components/FloatingCart';
import CartModal from './components/CartModal';
import AddItemModal from './components/AddItemModal';

type Theme = 'light' | 'dark';

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>('ar');
  const [theme, setTheme] = useState<Theme>('light');
  const [cart, setCart] = useState<MenuItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>(MENU_DATA[0]?.id || '');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const navLinkRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const navContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const storedTheme = localStorage.getItem('theme') as Theme;
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = storedTheme || (systemPrefersDark ? 'dark' : 'light');
    setTheme(initialTheme);
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  const t = useCallback((key: keyof typeof translations['ar'], vars: Record<string, string | number> = {}) => {
    let str = translations[language][key] || key;
    for (const k in vars) {
      str = str.replace(`{${k}}`, String(vars[k]));
    }
    return str;
  }, [language]);

  const handleAddToCart = (itemToAdd: MenuItem, quantity: number) => {
    const items = Array(quantity).fill(itemToAdd);
    setCart(prevCart => [...prevCart, ...items]);
  };

  const handleOpenAddItemModal = (item: MenuItem) => {
    setSelectedItem(item);
  };

  const handleCloseAddItemModal = () => {
    setSelectedItem(null);
  };

  const handleRemoveFromCart = (itemId: string) => {
    setCart(prevCart => {
      const itemIndex = prevCart.findIndex(item => item.id === itemId);
      if (itemIndex > -1) {
        const newCart = [...prevCart];
        newCart.splice(itemIndex, 1);
        return newCart;
      }
      return prevCart;
    });
  };

  const handlePlaceOrder = () => {
    alert(language === 'ar' ? 'تم إرسال طلبك بنجاح!' : 'Your order has been placed successfully!');
    setCart([]);
    setIsCartOpen(false);
  };

  const handleCategoryClick = (categoryId: string) => {
    sectionRefs.current[categoryId]?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  const handleScroll = useCallback(() => {
    const scrollPosition = window.scrollY;
    let currentCategory = '';
    const topOffset = navContainerRef.current ? navContainerRef.current.offsetHeight + 20 : 80;

    for (const category of MENU_DATA) {
      const section = sectionRefs.current[category.id];
      if (section && section.offsetTop - topOffset <= scrollPosition) {
        currentCategory = category.id;
      } else {
        break;
      }
    }

    if (currentCategory && currentCategory !== activeCategory) {
      setActiveCategory(currentCategory);
    }
  }, [activeCategory]);
  
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [handleScroll]);

  useEffect(() => {
    if (isCartOpen || selectedItem) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
        document.body.style.overflow = 'auto';
    };
  }, [isCartOpen, selectedItem]);

  useEffect(() => {
    const activeLink = navLinkRefs.current[activeCategory];
    if (activeLink && navContainerRef.current) {
      activeLink.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest'
      });
    }
  }, [activeCategory]);
  
  return (
    <div className="max-w-md mx-auto bg-white dark:bg-slate-900 shadow-lg min-h-screen">
      <Header 
        language={language}
        onToggleLanguage={() => setLanguage(lang => lang === 'ar' ? 'en' : 'ar')}
        t={t}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      <CategoryNav
        categories={MENU_DATA}
        activeCategory={activeCategory}
        onCategoryClick={handleCategoryClick}
        navLinkRefs={navLinkRefs}
        navContainerRef={navContainerRef}
        language={language}
      />
      <main className="p-4" style={{ paddingBottom: cart.length > 0 ? '100px' : '20px' }}>
        {MENU_DATA.map((category) => (
          <div key={category.id} ref={(el) => (sectionRefs.current[category.id] = el)}>
            <MenuSection
              category={category}
              onItemSelect={handleOpenAddItemModal}
              language={language}
              t={t}
            />
          </div>
        ))}
      </main>
      <FloatingCart cart={cart} onViewCart={() => setIsCartOpen(true)} t={t} />
      <CartModal 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onRemoveItem={handleRemoveFromCart}
        onPlaceOrder={handlePlaceOrder}
        language={language}
        t={t}
      />
      <AddItemModal
        isOpen={!!selectedItem}
        onClose={handleCloseAddItemModal}
        item={selectedItem}
        onAddToCart={handleAddToCart}
        language={language}
        t={t}
      />
    </div>
  );
};

export default App;
