import type { Drink } from '../components/DrinkCard';

// Dữ liệu DRINKS: 9 bản ghi (số lẻ), có 1 đồ uống hết hàng (isAvailable: false)
export const DRINKS: Drink[] = [
  {
    id: '1',
    name: 'Cà phê đen đá',
    category: 'Cà phê',
    price: 25000,
    rating: 8.5,
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=600&h=600&fit=crop&auto=format',
    isAvailable: true,
  },
  {
    id: '2',
    name: 'Cà phê sữa đá',
    category: 'Cà phê',
    price: 29000,
    rating: 9.2,
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=600&h=600&fit=crop&auto=format',
    isAvailable: true,
  },
  {
    id: '3',
    name: 'Bạc xỉu',
    category: 'Cà phê',
    price: 32000,
    rating: 8.8,
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&h=600&fit=crop&auto=format',
    isAvailable: true,
  },
  {
    id: '4',
    name: 'Trà đào cam sả',
    category: 'Trà',
    price: 35000,
    rating: 9.0,
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=600&h=600&fit=crop&auto=format',
    isAvailable: true,
  },
  {
    id: '5',
    name: 'Trà sữa trân châu',
    category: 'Trà sữa',
    price: 39000,
    rating: 8.9,
    image: 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=600&h=600&fit=crop&auto=format',
    isAvailable: true,
  },
  {
    id: '6',
    name: 'Matcha latte',
    category: 'Trà',
    price: 42000,
    rating: 8.2,
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=600&h=600&fit=crop&auto=format',
    isAvailable: false,
  },
  {
    id: '7',
    name: 'Nước cam ép',
    category: 'Nước ép',
    price: 30000,
    rating: 8.0,
    image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600&h=600&fit=crop&auto=format',
    isAvailable: true,
  },
  {
    id: '8',
    name: 'Sinh tố bơ',
    category: 'Sinh tố',
    price: 38000,
    rating: 8.7,
    image: 'https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=600&h=600&fit=crop&auto=format',
    isAvailable: true,
  },
  {
    id: '9',
    name: 'Soda chanh bạc hà',
    category: 'Soda',
    price: 33000,
    rating: 7.9,
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&h=600&fit=crop&auto=format',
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
