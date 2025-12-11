# Hướng Dẫn Xử Lý Lỗi

## ❌ Lỗi "Failed to fetch"

### Nguyên nhân
Lỗi này xảy ra khi frontend không thể kết nối đến backend server.

### Giải pháp

#### 1. Kiểm tra Backend Server đang chạy

**Mở terminal/PowerShell và chạy:**
```powershell
cd backend
npm run dev
```

**Bạn sẽ thấy:**
```
✅ Connected to MongoDB
🚀 Server is running on port 5000
📍 API URL: http://localhost:5000/api
```

**Nếu không thấy các dòng trên:**
- Kiểm tra MongoDB đã chạy chưa (xem `backend/MONGODB_SETUP.md`)
- Kiểm tra file `.env` trong thư mục `backend`

#### 2. Kiểm tra Backend có hoạt động không

Mở browser và truy cập:
```
http://localhost:5000/api/health
```

**Kết quả mong đợi:**
```json
{"status":"OK","message":"Portfolio API is running"}
```

**Nếu không thấy:**
- Backend chưa chạy hoặc đang chạy ở port khác
- Kiểm tra console của backend để xem lỗi

#### 3. Kiểm tra File .env của Frontend

Tạo file `.env` trong thư mục `vite-project` (cùng cấp với `package.json`):

```env
VITE_API_URL=http://localhost:5000/api
```

**Lưu ý:**
- File phải tên là `.env` (không phải `.env.txt`)
- Sau khi tạo/sửa file `.env`, cần **restart frontend server**

#### 4. Restart Frontend Server

Sau khi tạo/sửa file `.env`:

```powershell
# Dừng server (Ctrl+C)
# Sau đó chạy lại:
npm run dev
```

#### 5. Kiểm tra Port

- **Frontend:** Mặc định chạy trên `http://localhost:5173` (hoặc port khác nếu 5173 bận)
- **Backend:** Phải chạy trên `http://localhost:5000`

Nếu backend chạy trên port khác, cập nhật `VITE_API_URL` trong file `.env`

#### 6. Kiểm tra CORS

Backend đã cấu hình CORS, nhưng nếu vẫn lỗi:

Kiểm tra trong `backend/server.js` có dòng:
```javascript
app.use(cors());
```

#### 7. Kiểm tra Firewall/Antivirus

Đôi khi firewall hoặc antivirus chặn kết nối localhost. Tạm thời tắt để test.

---

## 🔍 Debug Steps

### Bước 1: Kiểm tra Backend
```powershell
# Terminal 1
cd backend
npm run dev
```

### Bước 2: Kiểm tra Frontend .env
```powershell
# Kiểm tra file .env có tồn tại không
cd vite-project
ls .env
# hoặc
dir .env
```

### Bước 3: Mở Browser Console (F12)
- Tab "Console" sẽ hiển thị logs
- Tab "Network" sẽ hiển thị các request

### Bước 4: Kiểm tra Request
Trong Browser Console, khi submit form, bạn sẽ thấy:
```
🌐 API Call: POST http://localhost:5000/api/contacts
```

Nếu URL khác, có nghĩa là `VITE_API_URL` chưa đúng.

---

## ✅ Checklist

- [ ] Backend server đang chạy (`npm run dev` trong thư mục `backend`)
- [ ] MongoDB đã kết nối (thấy dòng `✅ Connected to MongoDB`)
- [ ] File `.env` tồn tại trong thư mục `vite-project`
- [ ] File `.env` có nội dung: `VITE_API_URL=http://localhost:5000/api`
- [ ] Frontend server đã được restart sau khi tạo/sửa `.env`
- [ ] Backend chạy trên port 5000
- [ ] Có thể truy cập `http://localhost:5000/api/health`

---

## 🆘 Vẫn Không Được?

1. **Kiểm tra cả 2 terminal:**
   - Terminal 1: Backend (port 5000)
   - Terminal 2: Frontend (port 5173 hoặc 3001)

2. **Xem logs:**
   - Backend console: Có request đến không?
   - Frontend console: Có lỗi gì không?

3. **Thử lại:**
   - Dừng cả 2 server (Ctrl+C)
   - Chạy lại backend trước
   - Sau đó chạy frontend

4. **Kiểm tra port:**
   ```powershell
   # Kiểm tra port 5000 có đang được sử dụng không
   netstat -an | findstr 5000
   ```

---

## 📞 Thông Tin Hữu Ích

- Backend URL: `http://localhost:5000/api`
- Health Check: `http://localhost:5000/api/health`
- API Root: `http://localhost:5000/api` (sẽ trả về danh sách endpoints)


