import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';

import { DRINKS, formatPrice } from '../data/drinks';
import { addToCart, removeFromCart } from '../store/cartSlice';
import type { RootState } from '../store/store';
import type { RootStackParamList } from '../App';

type DetailRoute = RouteProp<RootStackParamList, 'Detail'>;

export default function DetailScreen() {
  const route = useRoute<DetailRoute>();
  // Câu 8c: đọc id từ route.params, tìm đồ uống trong DRINKS
  const { id } = route.params;
  const drink = DRINKS.find((d) => d.id === id);

  const dispatch = useDispatch();
  // Kiểm tra đồ uống đã có trong giỏ chưa
  const inCart = useSelector((state: RootState) =>
    state.cart.items.some((item) => item.id === id)
  );

  if (!drink) {
    return (
      <View style={styles.center}>
        <Text>Không tìm thấy đồ uống.</Text>
      </View>
    );
  }

  // Câu 9c: Thêm vào giỏ / Xóa khỏi giỏ
  const handleCartPress = () => {
    if (inCart) {
      dispatch(removeFromCart(drink.id));
    } else {
      dispatch(addToCart(drink));
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Image
        source={{ uri: drink.image }}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.sheet}>
        <Text style={styles.name}>{drink.name}</Text>

        <View style={styles.categoryChip}>
          <Text style={styles.category}>{drink.category}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.price}>{formatPrice(drink.price)}</Text>
          <View style={styles.ratingPill}>
            <Text style={styles.rating}>⭐ {drink.rating.toFixed(1)}</Text>
          </View>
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

        <TouchableOpacity
          style={[styles.button, inCart && styles.buttonRemove]}
          onPress={handleCartPress}
        >
          <Text style={styles.buttonText}>
            {inCart ? 'Xóa khỏi giỏ' : 'Thêm vào giỏ'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f2ec',
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: 300,
    borderRadius: 24,
    backgroundColor: '#f0e8dd',
  },
  sheet: {
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 20,
    marginTop: -28,
    marginHorizontal: 8,
    shadowColor: '#4b382a',
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 5 },
    elevation: 4,
  },
  name: {
    fontSize: 25,
    fontWeight: '800',
    color: '#2d1f16',
    letterSpacing: 0.3,
  },
  categoryChip: {
    alignSelf: 'flex-start',
    backgroundColor: '#f5e6d8',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 5,
    marginTop: 10,
  },
  category: {
    fontSize: 12,
    fontWeight: '700',
    color: '#c67c4e',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  price: {
    fontSize: 25,
    fontWeight: '800',
    color: '#c67c4e',
  },
  ratingPill: {
    backgroundColor: '#fff4e0',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  rating: {
    fontSize: 15,
    fontWeight: '700',
    color: '#8a6d3b',
  },
  statusPill: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginTop: 14,
  },
  statusPillIn: {
    backgroundColor: '#e8f5ec',
  },
  statusPillOut: {
    backgroundColor: '#fbeaea',
  },
  statusText: {
    fontSize: 13,
    fontWeight: '600',
  },
  statusTextIn: {
    color: '#2e7d4f',
  },
  statusTextOut: {
    color: '#c04545',
  },
  button: {
    backgroundColor: '#c67c4e',
    borderRadius: 999,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 22,
    shadowColor: '#c67c4e',
    shadowOpacity: 0.35,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  buttonRemove: {
    backgroundColor: '#c04545',
    shadowColor: '#c04545',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
    letterSpacing: 0.3,
  },
});
