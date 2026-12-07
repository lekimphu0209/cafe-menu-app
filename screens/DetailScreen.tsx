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

      <Text style={styles.name}>{drink.name}</Text>
      <Text style={styles.category}>{drink.category}</Text>

      <View style={styles.row}>
        <Text style={styles.price}>{formatPrice(drink.price)}</Text>
        <Text style={styles.rating}>⭐ {drink.rating.toFixed(1)}</Text>
      </View>

      <Text style={styles.status}>
        {drink.isAvailable ? '✅ Còn hàng' : '❌ Hết hàng'}
      </Text>

      <TouchableOpacity
        style={[styles.button, inCart && styles.buttonRemove]}
        onPress={handleCartPress}
      >
        <Text style={styles.buttonText}>
          {inCart ? 'Xóa khỏi giỏ' : 'Thêm vào giỏ'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f1ea',
  },
  content: {
    padding: 16,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: 300,
    borderRadius: 16,
    backgroundColor: '#eee',
  },
  name: {
    fontSize: 24,
    fontWeight: '800',
    color: '#333',
    marginTop: 16,
  },
  category: {
    fontSize: 15,
    color: '#888',
    marginTop: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  price: {
    fontSize: 20,
    fontWeight: '700',
    color: '#8b5e34',
  },
  rating: {
    fontSize: 16,
    color: '#555',
  },
  status: {
    fontSize: 15,
    marginTop: 8,
  },
  button: {
    backgroundColor: '#2f6f4f',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonRemove: {
    backgroundColor: '#b23b3b',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});
