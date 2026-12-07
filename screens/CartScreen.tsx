import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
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
        <Text style={styles.emptyText}>Giỏ hàng trống.</Text>
      ) : (
        <>
          <FlatList
            data={items}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.itemRow}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemPrice}>{formatPrice(item.price)}</Text>
              </View>
            )}
            contentContainerStyle={styles.listContent}
          />
          {/* Câu 10d: tổng tiền dạng "Tổng: 87.000đ" */}
          <View style={styles.totalRow}>
            <Text style={styles.totalText}>Tổng: {formatPrice(total)}</Text>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f1ea',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 48,
    fontSize: 16,
    color: '#888',
  },
  listContent: {
    padding: 16,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    flex: 1,
    marginRight: 8,
  },
  itemPrice: {
    fontSize: 15,
    fontWeight: '700',
    color: '#8b5e34',
  },
  totalRow: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#ddd',
    backgroundColor: '#fff',
  },
  totalText: {
    fontSize: 18,
    fontWeight: '800',
    color: '#5c3d21',
    textAlign: 'right',
  },
});
