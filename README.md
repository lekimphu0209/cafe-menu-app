# Cafe Menu App — Đề thi cuối kỳ Lập trình thiết bị di động

Code hoàn chỉnh 10 câu, chạy được trên **https://snack.expo.dev** (chế độ web, không cần đăng nhập).

## Cấu trúc file (giống hệt cấu trúc trên Snack)

```
cafe-menu-app/
├── App.tsx                  ← Câu 1a, 8a, 9b: SafeAreaProvider + Provider + NavigationContainer + Stack
├── data/
│   └── drinks.ts            ← DRINKS (9 món, 1 món hết hàng), loadDrinks(), formatPrice()
├── components/
│   └── DrinkCard.tsx        ← Câu 3, 4: kiểu Drink/DrinkCardProps, layout row/tile, React.memo
├── screens/
│   ├── HomeScreen.tsx       ← Câu 1, 2, 5, 6, 7: FlatList, Switch, refresh, tìm kiếm
│   ├── DetailScreen.tsx     ← Câu 8, 9: chi tiết + nút Thêm/Xóa giỏ
│   └── CartScreen.tsx       ← Câu 10: giỏ hàng + tổng tiền
└── store/
    ├── cartSlice.ts         ← Câu 9a, 10a: createSlice + selectors
    └── store.ts             ← Câu 9a: configureStore
```

## Cách đưa code lên Snack Expo (không cần đăng nhập)

1. Mở **https://snack.expo.dev** — một project mẫu hiện ra với file `App.tsx`.
2. Ở panel **Files** bên trái, tạo các thư mục/file giống hệt cấu trúc trên:
   - Nhấn nút **+** cạnh "Files" → chọn **Folder** để tạo `data`, `components`, `screens`, `store`.
   - Nhấn **+** → **File** để tạo từng file, đặt tên đúng như `drinks.ts`, `DrinkCard.tsx`, ...
3. Copy nội dung từng file trong thư mục này paste sang file tương ứng trên Snack
   (paste `App.tsx` cuối cùng).
4. **Thêm dependencies**: khi paste code có `import ...` thư viện ngoài, Snack thường hiện
   thông báo gợi ý — bấm **Add dependency**. Nếu không hiện, mở file `package.json` trên Snack
   và thêm vào `dependencies` (Snack tự chọn version đúng khi bạn gõ tên gói vào ô search của nó):
   - `@react-navigation/native`
   - `@react-navigation/native-stack`
   - `react-native-screens`
   - `react-native-safe-area-context`
   - `@reduxjs/toolkit`
   - `react-redux`
5. Ở panel preview bên phải, chọn tab **Web** → bấm **Tap to play** / reload.
   Ảnh lấy từ picsum.photos nên cần mạng internet.

## Checklist chụp hình minh chứng từng câu (chụp toàn màn hình, có ngày giờ)

| Câu | Nội dung cần chụp |
|-----|-------------------|
| 1 | Màn hình chính có tiêu đề "Cafe Menu" |
| 2 | Danh sách hiển thị tên/rating/trạng thái ✅❌ (và spinner lúc đầu nếu kịp) |
| 3 | Nhấn 1 thẻ → quay lại thấy dòng "Đã chọn: ..." |
| 4 | So sánh hiển thị 1 cột (row) và 2 cột (tile, ⭐ đè lên ảnh, ẩn danh mục) |
| 5 | Bật Switch "Dạng lưới" → 2 cột, item cuối lẻ không bị kéo giãn |
| 6 | Bấm "Làm mới" → danh sách tải lại, chế độ cột giữ nguyên |
| 7 | Gõ từ khóa lọc danh sách; nhập từ khóa không có → "Không tìm thấy đồ uống."; nút "Xóa" |
| 8 | Nhấn thẻ → sang Detail đủ thông tin; bấm back về Home |
| 9 | Ở Detail bấm "Thêm vào giỏ" → nút đổi thành "Xóa khỏi giỏ" |
| 10 | Nút "Giỏ hàng (N)" tự cập nhật; màn Cart liệt kê món + "Tổng: xx.xxxđ"; giỏ trống → "Giỏ hàng trống." |

## (Tùy chọn) Chạy local trên VS Code

```bash
cd cafe-menu-app
npm install
npx expo start --web
```

Nếu `npm install` báo lỗi version, chạy `npx expo install` cho các gói expo/react-native
để Expo tự chọn version tương thích.
