# Hướng Dẫn Setup Giai Đoạn 2

Hướng dẫn chi tiết để chạy ứng dụng Portfolio với Backend API.

## 📋 Yêu Cầu

- Node.js >= 16.x
- MongoDB (local hoặc MongoDB Atlas)
- npm hoặc yarn

## 🚀 Bước 1: Setup Backend

### 1.1. Cài đặt dependencies
```bash
cd backend
npm install
```

### 1.2. Cấu hình môi trường
1. Copy file `env.example.txt` thành `.env`:
```bash
cp env.example.txt .env
```

2. Mở file `.env` và cập nhật:
```env
PORT=5000
NODE_ENV=development

# MongoDB - Chọn một trong hai:
# Local MongoDB:
MONGODB_URI=mongodb://localhost:27017/portfolio

# Hoặc MongoDB Atlas (cloud):
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio?retryWrites=true&w=majority

# Email Configuration (cho form liên hệ)
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
CONTACT_EMAIL=your-email@gmail.com
```

### 1.3. Cấu hình Email (Gmail)

**Để gửi email từ form liên hệ:**

1. **Bật 2-Step Verification** trên Google Account:
   - Truy cập: https://myaccount.google.com/security
   - Bật "2-Step Verification"

2. **Tạo App Password**:
   - Truy cập: https://myaccount.google.com/apppasswords
   - Chọn "Mail" và "Other (Custom name)"
   - Nhập tên: "Portfolio API"
   - Copy password được tạo (16 ký tự)
   - Dán vào `EMAIL_PASS` trong file `.env`

**Lưu ý:** Nếu không cấu hình email, form liên hệ vẫn sẽ lưu vào database nhưng không gửi email.

### 1.4. Chạy MongoDB

**Option 1: Local MongoDB**
```bash
# Windows
mongod

# Mac/Linux
sudo systemctl start mongod
```

**Option 2: MongoDB Atlas (Cloud - Miễn phí)**
1. Đăng ký tại: https://www.mongodb.com/cloud/atlas
2. Tạo cluster miễn phí
3. Tạo database user
4. Whitelist IP (0.0.0.0/0 cho development)
5. Copy connection string vào `MONGODB_URI`

### 1.5. Seed dữ liệu mẫu (Tùy chọn)
```bash
npm run seed
```

Script này sẽ thêm 3 bài viết và 3 dự án mẫu vào database.

### 1.6. Chạy Backend Server
```bash
npm run dev
```

Server sẽ chạy tại: `http://localhost:5000`

Kiểm tra: Mở browser và truy cập `http://localhost:5000/api/health`

## 🎨 Bước 2: Setup Frontend

### 2.1. Cài đặt dependencies (nếu chưa có)
```bash
# Từ thư mục root vite-project
npm install
```

### 2.2. Cấu hình môi trường
1. Tạo file `.env` trong thư mục `vite-project`:
```bash
# Windows PowerShell
New-Item .env

# Mac/Linux
touch .env
```

2. Thêm vào file `.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

### 2.3. Chạy Frontend
```bash
npm run dev
```

Frontend sẽ chạy tại: `http://localhost:5173`

## ✅ Bước 3: Kiểm Tra

1. **Backend API:**
   - Mở: `http://localhost:5000/api/health`
   - Kết quả: `{"status":"OK","message":"Portfolio API is running"}`

2. **Frontend:**
   - Mở: `http://localhost:5173`
   - Kiểm tra các trang:
     - Trang chủ: Bài viết mới nhất được load từ API
     - Trang Bài viết: Danh sách bài viết từ API
     - Trang Kỹ năng: Dự án từ API
     - Trang Liên hệ: Gửi form và kiểm tra email

3. **Database:**
   - Sử dụng MongoDB Compass hoặc mongo shell để xem dữ liệu
   - Collections: `posts`, `projects`, `contacts`

## 🐛 Troubleshooting

### Backend không kết nối được MongoDB
- Kiểm tra MongoDB đang chạy: `mongod` hoặc MongoDB Atlas connection string
- Kiểm tra `MONGODB_URI` trong file `.env`

### Frontend không load được dữ liệu
- Kiểm tra backend đang chạy: `http://localhost:5000/api/health`
- Kiểm tra `VITE_API_URL` trong file `.env`
- Mở Developer Tools (F12) và xem Console để kiểm tra lỗi

### Email không gửi được
- Kiểm tra `EMAIL_USER` và `EMAIL_PASS` trong file `.env`
- Đảm bảo đã tạo App Password (không phải mật khẩu thường)
- Kiểm tra console log của backend để xem lỗi

### CORS Error
- Backend đã cấu hình CORS, nhưng nếu vẫn lỗi:
  - Kiểm tra `cors` package đã được cài đặt
  - Kiểm tra backend đang chạy đúng port

## 📝 Lưu Ý

- **Development:** Cả frontend và backend cần chạy đồng thời
- **Production:** Cần build frontend và deploy riêng
- **Security:** Trong production, nên thêm authentication cho admin routes
- **Email:** Có thể sử dụng các email service khác (SendGrid, Mailgun) thay vì Gmail

## 🎉 Hoàn Thành!

Bây giờ bạn đã có một ứng dụng Portfolio hoàn chỉnh với:
- ✅ Frontend Vue 3
- ✅ Backend Node.js + Express
- ✅ Database MongoDB
- ✅ Email service

Chúc bạn thành công! 🚀

