
export interface LocalizedString {
  ar: string;
  en: string;
}

export interface MenuItem {
  id: string;
  name: LocalizedString;
  price: number;
  description?: LocalizedString;
}

export interface MenuCategory {
  id: string;
  name: LocalizedString;
  items: MenuItem[];
}

export interface CartItem extends MenuItem {
  quantity: number;
}
