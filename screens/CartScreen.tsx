import React from 'react';
import { View, Text, FlatList, Image, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';

import { formatPrice } from '../data/drinks';
import { selectCartTotal } from '../store/cartSlice';
import type { RootState } from '../store/store';

export default function CartScreen() {
  // Câu 10a: đọc dữ liệu bằng useSelector
  const items = useSelector((state: RootState) => state.cart.items);
  const total = useSelector(selectCartTotal);

  return (
    <View style={styles.container}>
      {items.length === 0 ? (
        // Câu 10c: giỏ hàng trống
        <View style={styles.emptyWrap}>
          <Text style={styles.emptyIcon}>☕</Text>
          <Text style={styles.emptyText}>Giỏ hàng trống.</Text>
        </View>
      ) : (
        <>
          <FlatList
            data={items}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.itemRow}>
                <Image source={{ uri: item.image }} style={styles.itemImage} />
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemPrice}>{formatPrice(item.price)}</Text>
              </View>
            )}
            contentContainerStyle={styles.listContent}
          />
          {/* Câu 10d: tổng tiền dạng "Tổng: 87.000đ" */}
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Tổng: {formatPrice(total)}</Text>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f2ec',
  },
  emptyWrap: {
    alignItems: 'center',
    marginTop: 80,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
    color: '#9c8b7a',
  },
  listContent: {
    padding: 16,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
    shadowColor: '#4b382a',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  itemImage: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#f0e8dd',
    marginRight: 12,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2d1f16',
    flex: 1,
    marginRight: 8,
  },
  itemPrice: {
    fontSize: 15,
    fontWeight: '800',
    color: '#c67c4e',
  },
  totalRow: {
    padding: 18,
    backgroundColor: '#3e2723',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '800',
    color: '#fff7f0',
    textAlign: 'right',
    letterSpacing: 0.3,
  },
});
