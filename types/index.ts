export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  location: string;
  rating: number;
  reviewCount: number;
  image: string;
  isAdmired?: boolean;
  hasOffer?: boolean;
  offerLabel?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  quantity?: number;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Deal {
  id: string;
  title: string;
  description: string;
  bgColor: string;
  image?: string;
}

export interface SpotlightItem {
  id: string;
  image: string;
  category: string;
  title: string;
  description: string;
}

export interface TopListItem {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  reviewCount: string;
  image: string;
  isFavorite?: boolean;
}
