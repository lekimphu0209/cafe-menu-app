import type { Drink } from '../components/DrinkCard';

// Dữ liệu DRINKS: 9 bản ghi (số lẻ), có 1 đồ uống hết hàng (isAvailable: false)
export const DRINKS: Drink[] = [
  {
    id: '1',
    name: 'Cà phê đen đá',
    category: 'Cà phê',
    price: 25000,
    rating: 8.5,
    image: 'https://picsum.photos/seed/ca-phe-den/400/400',
    isAvailable: true,
  },
  {
    id: '2',
    name: 'Cà phê sữa đá',
    category: 'Cà phê',
    price: 29000,
    rating: 9.2,
    image: 'https://picsum.photos/seed/ca-phe-sua/400/400',
    isAvailable: true,
  },
  {
    id: '3',
    name: 'Bạc xỉu',
    category: 'Cà phê',
    price: 32000,
    rating: 8.8,
    image: 'https://picsum.photos/seed/bac-xiu/400/400',
    isAvailable: true,
  },
  {
    id: '4',
    name: 'Trà đào cam sả',
    category: 'Trà',
    price: 35000,
    rating: 9.0,
    image: 'https://picsum.photos/seed/tra-dao/400/400',
    isAvailable: true,
  },
  {
    id: '5',
    name: 'Trà sữa trân châu',
    category: 'Trà sữa',
    price: 39000,
    rating: 8.9,
    image: 'https://picsum.photos/seed/tra-sua/400/400',
    isAvailable: true,
  },
  {
    id: '6',
    name: 'Matcha latte',
    category: 'Trà',
    price: 42000,
    rating: 8.2,
    image: 'https://picsum.photos/seed/matcha-latte/400/400',
    isAvailable: false,
  },
  {
    id: '7',
    name: 'Nước cam ép',
    category: 'Nước ép',
    price: 30000,
    rating: 8.0,
    image: 'https://picsum.photos/seed/nuoc-cam/400/400',
    isAvailable: true,
  },
  {
    id: '8',
    name: 'Sinh tố bơ',
    category: 'Sinh tố',
    price: 38000,
    rating: 8.7,
    image: 'https://picsum.photos/seed/sinh-to-bo/400/400',
    isAvailable: true,
  },
  {
    id: '9',
    name: 'Soda chanh bạc hà',
    category: 'Soda',
    price: 33000,
    rating: 7.9,
    image: 'https://picsum.photos/seed/soda-chanh/400/400',
    isAvailable: true,
  },
];

// Câu 2: hàm loadDrinks() trả về Promise chứa mảng DRINKS sau ~800ms
export function loadDrinks(): Promise<Drink[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(DRINKS);
    }, 800);
  });
}

// Định dạng giá tiền: 25000 -> "25.000đ"
export function formatPrice(price: number): string {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + 'đ';
}
