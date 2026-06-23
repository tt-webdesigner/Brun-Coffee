export type ActiveView = 'home' | 'story' | 'menu' | 'contact';

export interface ReservationData {
  fullName: string;
  phone: string;
  guests: number;
  date: string;
  time: string;
  note?: string;
}

export interface MenuItem {
  id: string;
  title: string;
  price: string;
  description: string;
  image: string;
  category: 'Soğuk Kahveler' | 'Soğuk Matcha Latteler' | 'Sandviçler' | 'Tatlılar';
  badge?: string;
}
