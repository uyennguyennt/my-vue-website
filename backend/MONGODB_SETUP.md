# Hướng Dẫn Setup MongoDB

Có 2 cách để chạy MongoDB: Local hoặc MongoDB Atlas (Cloud).

## 🔵 Option 1: MongoDB Local (Trên máy của bạn)

### Windows

#### Cách 1: Cài đặt MongoDB Community Server
1. Tải MongoDB: https://www.mongodb.com/try/download/community
2. Cài đặt với tùy chọn mặc định
3. MongoDB sẽ tự động chạy như một Windows Service

#### Cách 2: Chạy MongoDB thủ công
```powershell
# Tìm đường dẫn MongoDB (thường là):
cd "C:\Program Files\MongoDB\Server\7.0\bin"

# Chạy MongoDB
.\mongod.exe
```

#### Cách 3: Sử dụng MongoDB Compass (GUI)
1. Tải MongoDB Compass: https://www.mongodb.com/try/download/compass
2. Cài đặt và mở Compass
3. Kết nối với: `mongodb://localhost:27017`

### Kiểm tra MongoDB đang chạy
Mở PowerShell và chạy:
```powershell
# Kiểm tra port 27017 có đang được sử dụng không
netstat -an | findstr 27017
```

Nếu thấy `LISTENING` thì MongoDB đang chạy.

---

## ☁️ Option 2: MongoDB Atlas (Cloud - Miễn phí - Khuyên dùng)

### Bước 1: Đăng ký tài khoản
1. Truy cập: https://www.mongodb.com/cloud/atlas
2. Đăng ký tài khoản miễn phí (Free tier)

### Bước 2: Tạo Cluster
1. Click "Build a Database"
2. Chọn "M0 FREE" (Miễn phí)
3. Chọn Cloud Provider và Region (gần Việt Nam nhất)
4. Đặt tên cluster (ví dụ: `Cluster0`)
5. Click "Create"

### Bước 3: Tạo Database User
1. Vào "Database Access" (menu bên trái)
2. Click "Add New Database User"
3. Chọn "Password" authentication
4. Nhập username và password (lưu lại để dùng sau)
5. Database User Privileges: chọn "Atlas admin" hoặc "Read and write to any database"
6. Click "Add User"

### Bước 4: Whitelist IP Address
1. Vào "Network Access" (menu bên trái)
2. Click "Add IP Address"
3. Chọn "Allow Access from Anywhere" (0.0.0.0/0) - cho development
   - **Lưu ý:** Trong production, chỉ whitelist IP cụ thể
4. Click "Confirm"

### Bước 5: Lấy Connection String
1. Vào "Database" (menu bên trái)
2. Click "Connect" trên cluster của bạn
3. Chọn "Connect your application"
4. Copy connection string, ví dụ:
   ```
   mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
5. Thay `<password>` bằng password bạn đã tạo ở Bước 3
6. Thêm tên database vào cuối: `/portfolio?retryWrites=true&w=majority`

### Bước 6: Cập nhật .env
Mở file `backend/.env` và cập nhật:
```env
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/portfolio?retryWrites=true&w=majority
```

---

## ✅ Kiểm tra kết nối

Sau khi setup xong, chạy lại seed script:
```bash
npm run seed
```

Nếu thành công, bạn sẽ thấy:
```
✅ Connected to MongoDB
🗑️  Cleared existing data
✅ Inserted 3 posts
✅ Inserted 3 projects
🎉 Database seeded successfully!
```

---

## 🐛 Troubleshooting

### Lỗi: `connect ECONNREFUSED`
- **Nguyên nhân:** MongoDB chưa chạy hoặc connection string sai
- **Giải pháp:**
  - Kiểm tra MongoDB đang chạy (Option 1)
  - Hoặc kiểm tra connection string trong `.env` (Option 2)

### Lỗi: `Authentication failed`
- **Nguyên nhân:** Username/password sai
- **Giải pháp:** Kiểm tra lại username và password trong connection string

### Lỗi: `IP not whitelisted`
- **Nguyên nhân:** IP của bạn chưa được whitelist trong MongoDB Atlas
- **Giải pháp:** Vào Network Access và thêm IP của bạn (hoặc 0.0.0.0/0 cho development)

---

## 💡 Khuyến nghị

- **Development:** Sử dụng MongoDB Atlas (dễ setup, không cần cài đặt)
- **Production:** Sử dụng MongoDB Atlas hoặc MongoDB trên server riêng

