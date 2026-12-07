import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { formatPrice } from '../data/drinks';

// Khai báo kiểu Drink (Câu 3a)
export interface Drink {
  id: string;
  name: string;
  category: string;
  price: number;
  rating: number;
  image: string;
  isAvailable: boolean;
}

// Khai báo kiểu DrinkCardProps (Câu 3a)
export interface DrinkCardProps {
  drink: Drink;
  layout?: 'row' | 'tile';
  onSelect: (id: string) => void;
}

function DrinkCard({ drink, layout = 'row', onSelect }: DrinkCardProps) {
  const isTile = layout === 'tile';

  return (
    <TouchableOpacity
      style={[styles.card, isTile && styles.cardTile]}
      activeOpacity={0.7}
      onPress={() => onSelect(drink.id)}
    >
      <View style={isTile && styles.imageWrapTile}>
        <Image
          source={{ uri: drink.image }}
          style={isTile ? styles.imageTile : styles.imageRow}
        />
        {isTile && (
          <View style={styles.ratingBadge}>
            <Text style={styles.ratingBadgeText}>
              ⭐ {drink.rating.toFixed(1)}
            </Text>
          </View>
        )}
      </View>

      <View style={[styles.info, isTile && styles.infoTile]}>
        <Text style={styles.name} numberOfLines={isTile ? 1 : 2}>
          {drink.name}
        </Text>
        {!isTile && <Text style={styles.category}>{drink.category}</Text>}
        <Text style={styles.price}>{formatPrice(drink.price)}</Text>
        {!isTile && (
          <Text style={styles.rating}>⭐ {drink.rating.toFixed(1)}</Text>
        )}
        <Text style={styles.status}>
          {drink.isAvailable ? '✅ Còn hàng' : '❌ Hết hàng'}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

// Câu 3d: export qua React.memo để tránh render lại không cần thiết
export default React.memo(DrinkCard);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 10,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  // Câu 4b: layout tile - bố cục dọc, thẻ rộng 48% (2 cột đều nhau, item lẻ không bị kéo giãn)
  cardTile: {
    width: '48%',
    flexDirection: 'column',
    alignItems: 'stretch',
    padding: 0,
    overflow: 'hidden',
  },
  imageWrapTile: {
    width: '100%',
  },
  // Câu 4a: layout row - ảnh 72x72 bên trái
  imageRow: {
    width: 72,
    height: 72,
    borderRadius: 8,
    backgroundColor: '#eee',
  },
  // Câu 4b: layout tile - ảnh chiếm hết bề ngang thẻ, aspectRatio 1
  imageTile: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: '#eee',
  },
  // Nhãn ⭐ đè lên góc ảnh
  ratingBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: 'rgba(0,0,0,0.65)',
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  ratingBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  info: {
    flex: 1,
    marginLeft: 10,
  },
  infoTile: {
    marginLeft: 0,
    padding: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
  },
  category: {
    fontSize: 13,
    color: '#888',
    marginTop: 2,
  },
  price: {
    fontSize: 15,
    fontWeight: '600',
    color: '#8b5e34',
    marginTop: 4,
  },
  rating: {
    fontSize: 13,
    color: '#555',
    marginTop: 2,
  },
  status: {
    fontSize: 13,
    marginTop: 2,
  },
});
