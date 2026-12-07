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
        <View style={styles.priceRow}>
          <Text style={styles.price}>{formatPrice(drink.price)}</Text>
          {!isTile && (
            <Text style={styles.rating}>⭐ {drink.rating.toFixed(1)}</Text>
          )}
        </View>
        <View
          style={[
            styles.statusPill,
            drink.isAvailable ? styles.statusPillIn : styles.statusPillOut,
          ]}
        >
          <Text
            style={[
              styles.statusText,
              drink.isAvailable ? styles.statusTextIn : styles.statusTextOut,
            ]}
          >
            {drink.isAvailable ? '✅ Còn hàng' : '❌ Hết hàng'}
          </Text>
        </View>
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
    borderRadius: 18,
    padding: 12,
    marginBottom: 12,
    shadowColor: '#4b382a',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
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
    borderRadius: 14,
    backgroundColor: '#f0e8dd',
  },
  // Câu 4b: layout tile - ảnh chiếm hết bề ngang thẻ, aspectRatio 1
  imageTile: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: '#f0e8dd',
  },
  // Nhãn ⭐ đè lên góc ảnh
  ratingBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: 'rgba(43, 30, 20, 0.72)',
    borderRadius: 999,
    paddingHorizontal: 9,
    paddingVertical: 4,
  },
  ratingBadgeText: {
    color: '#ffd98e',
    fontSize: 12,
    fontWeight: '700',
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  infoTile: {
    marginLeft: 0,
    padding: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2d1f16',
    letterSpacing: 0.2,
  },
  category: {
    fontSize: 11,
    fontWeight: '600',
    color: '#c67c4e',
    marginTop: 3,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 5,
  },
  price: {
    fontSize: 16,
    fontWeight: '800',
    color: '#c67c4e',
  },
  rating: {
    fontSize: 13,
    fontWeight: '600',
    color: '#8a7a6d',
  },
  statusPill: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginTop: 7,
  },
  statusPillIn: {
    backgroundColor: '#e8f5ec',
  },
  statusPillOut: {
    backgroundColor: '#fbeaea',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  statusTextIn: {
    color: '#2e7d4f',
  },
  statusTextOut: {
    color: '#c04545',
  },
});
