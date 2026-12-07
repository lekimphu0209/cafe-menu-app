import React, { useCallback, useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  Switch,
  TextInput,
  TouchableOpacity,
  RefreshControl,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSelector } from 'react-redux';

import DrinkCard from '../components/DrinkCard';
import type { Drink } from '../components/DrinkCard';
import { loadDrinks } from '../data/drinks';
import { selectCartCount } from '../store/cartSlice';
import type { RootStackParamList } from '../App';

type HomeNav = NativeStackNavigationProp<RootStackParamList, 'Home'>;

export default function HomeScreen() {
  const navigation = useNavigation<HomeNav>();
  const cartCount = useSelector(selectCartCount);

  const [drinks, setDrinks] = useState<Drink[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [isTile, setIsTile] = useState(false); // Câu 5a: Switch "Dạng lưới"
  const [query, setQuery] = useState(''); // Câu 7a: từ khóa tìm kiếm
  const [selectedName, setSelectedName] = useState('');

  // Câu 2: tải dữ liệu qua loadDrinks()
  const fetchDrinks = useCallback(async () => {
    const data = await loadDrinks();
    setDrinks(data);
  }, []);

  useEffect(() => {
    setLoading(true);
    fetchDrinks().finally(() => setLoading(false));
  }, [fetchDrinks]);

  // Câu 6a: kéo xuống làm mới / nút "Làm mới" (6c) gọi cùng hàm này
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchDrinks().finally(() => setRefreshing(false));
  }, [fetchDrinks]);

  // Câu 3c + 8b: nhấn thẻ -> hiển thị "Đã chọn" ở Home và điều hướng sang Detail
  const handleSelect = useCallback(
    (id: string) => {
      const drink = drinks.find((d) => d.id === id);
      if (drink) {
        setSelectedName(drink.name);
      }
      navigation.navigate('Detail', { id });
    },
    [drinks, navigation]
  );

  const numColumns = isTile ? 2 : 1;

  // Câu 7b: lọc theo tên, không phân biệt hoa thường
  const filteredDrinks = drinks.filter((d) =>
    d.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      {/* Câu 1c: tiêu đề trên cùng */}
      <View style={styles.header}>
        <Text style={styles.title}>Cafe Menu</Text>
        <Text style={styles.subtitle}>Chọn món yêu thích của bạn</Text>
      </View>

      <View style={styles.controls}>
        {/* Câu 5a: Switch "Dạng lưới" */}
        <View style={styles.switchRow}>
          <Switch
            value={isTile}
            onValueChange={setIsTile}
            trackColor={{ false: '#d8cfc4', true: '#c67c4e' }}
            thumbColor="#fff"
          />
          <Text style={styles.switchLabel}>Dạng lưới</Text>
        </View>

        {/* Câu 6c: nút "Làm mới" cho web */}
        <TouchableOpacity style={styles.button} onPress={onRefresh}>
          <Text style={styles.buttonText}>Làm mới</Text>
        </TouchableOpacity>

        {/* Câu 10b: nút Giỏ hàng (N) */}
        <TouchableOpacity
          style={[styles.button, styles.cartButton]}
          onPress={() => navigation.navigate('Cart')}
        >
          <Text style={styles.buttonText}>Giỏ hàng ({cartCount})</Text>
        </TouchableOpacity>
      </View>

      {/* Câu 7a: ô tìm kiếm */}
      <View style={styles.searchRow}>
        <TextInput
          style={styles.searchInput}
          placeholder="Tìm đồ uống..."
          value={query}
          onChangeText={setQuery}
        />
        {/* Câu 7d: nút Xóa đưa ô tìm kiếm về rỗng */}
        <TouchableOpacity style={styles.button} onPress={() => setQuery('')}>
          <Text style={styles.buttonText}>Xóa</Text>
        </TouchableOpacity>
      </View>

      {/* Câu 3c: dòng "Đã chọn: ..." vẫn hiển thị khi quay lại Home */}
      {selectedName !== '' && (
        <View style={styles.selectedBanner}>
          <Text style={styles.selectedText}>Đã chọn: {selectedName}</Text>
        </View>
      )}

      {/* Câu 2c: ActivityIndicator khi đang tải */}
      {loading ? (
        <ActivityIndicator size="large" color="#c67c4e" style={styles.loading} />
      ) : (
        <FlatList
          key={String(numColumns)} // Câu 5c: key đổi theo số cột
          data={filteredDrinks}
          keyExtractor={(item) => item.id}
          numColumns={numColumns} // Câu 5b
          columnWrapperStyle={numColumns > 1 ? styles.columnWrapper : undefined} // Câu 5d
          renderItem={({ item }) => (
            <DrinkCard
              drink={item}
              layout={isTile ? 'tile' : 'row'}
              onSelect={handleSelect}
            />
          )}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          // Câu 7c: không có kết quả phù hợp
          ListEmptyComponent={
            <Text style={styles.emptyText}>Không tìm thấy đồ uống.</Text>
          }
          contentContainerStyle={styles.listContent}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#f7f2ec',
  },
  header: {
    backgroundColor: '#3e2723',
    paddingVertical: 22,
    paddingHorizontal: 16,
    alignItems: 'center',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    marginBottom: 14,
  },
  title: {
    fontSize: 27,
    fontWeight: '800',
    color: '#fff7f0',
    letterSpacing: 1.2,
  },
  subtitle: {
    fontSize: 13,
    color: '#d8bfa5',
    marginTop: 4,
    letterSpacing: 0.4,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    gap: 8,
    flexWrap: 'wrap',
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  switchLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4b382a',
  },
  button: {
    backgroundColor: '#c67c4e',
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 9,
    shadowColor: '#c67c4e',
    shadowOpacity: 0.3,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  cartButton: {
    backgroundColor: '#3e2723',
    shadowColor: '#3e2723',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 13,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    marginTop: 10,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 999,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#e5d9cc',
    fontSize: 14,
    color: '#2d1f16',
  },
  selectedBanner: {
    alignSelf: 'flex-start',
    marginHorizontal: 12,
    marginTop: 10,
    backgroundColor: '#e8f5ec',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  selectedText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#2e7d4f',
  },
  loading: {
    marginTop: 32,
  },
  listContent: {
    paddingHorizontal: 12,
    paddingTop: 10,
    paddingBottom: 24,
  },
  // Câu 5d: tạo khoảng cách giữa 2 cột
  columnWrapper: {
    justifyContent: 'space-between',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 32,
    fontSize: 15,
    color: '#9c8b7a',
  },
});
