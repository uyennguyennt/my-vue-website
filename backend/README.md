# Portfolio Backend API

Backend API cho ứng dụng Portfolio được xây dựng với Node.js, Express và MongoDB.

## 🚀 Cài đặt

### Yêu cầu
- Node.js >= 16.x
- MongoDB (local hoặc MongoDB Atlas)
- npm hoặc yarn

### Bước 1: Cài đặt dependencies
```bash
cd backend
npm install
```

### Bước 2: Cấu hình môi trường
1. Copy file `.env.example` thành `.env`:
```bash
cp .env.example .env
```

2. Cập nhật các biến môi trường trong file `.env`:
   - `MONGODB_URI`: Đường dẫn kết nối MongoDB
   - `EMAIL_USER`: Email để gửi thông báo
   - `EMAIL_PASS`: App password của email (xem hướng dẫn bên dưới)
   - `CONTACT_EMAIL`: Email nhận thông báo từ form liên hệ

### Bước 3: Cấu hình Email (Gmail)

1. **Bật 2-Step Verification** trên tài khoản Google của bạn
2. **Tạo App Password**:
   - Truy cập: https://myaccount.google.com/apppasswords
   - Chọn "Mail" và "Other (Custom name)"
   - Nhập tên: "Portfolio API"
   - Copy password được tạo
   - Dán vào `EMAIL_PASS` trong file `.env`

### Bước 4: Chạy MongoDB

**Local MongoDB:**
```bash
# Windows
mongod

# Mac/Linux
sudo systemctl start mongod
```

**Hoặc sử dụng MongoDB Atlas** (cloud):
- Đăng ký tại: https://www.mongodb.com/cloud/atlas
- Tạo cluster miễn phí
- Copy connection string vào `MONGODB_URI`

### Bước 5: Chạy server

**Development mode (với nodemon):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

Server sẽ chạy tại: `http://localhost:5000`

## 📡 API Endpoints

### Posts
- `GET /api/posts` - Lấy tất cả bài viết (published)
- `GET /api/posts/:slug` - Lấy bài viết theo slug
- `POST /api/posts` - Tạo bài viết mới (Admin)
- `PUT /api/posts/:id` - Cập nhật bài viết (Admin)
- `DELETE /api/posts/:id` - Xóa bài viết (Admin)

### Projects
- `GET /api/projects` - Lấy tất cả dự án
- `GET /api/projects/featured` - Lấy dự án nổi bật
- `GET /api/projects/:id` - Lấy dự án theo ID
- `POST /api/projects` - Tạo dự án mới (Admin)
- `PUT /api/projects/:id` - Cập nhật dự án (Admin)
- `DELETE /api/projects/:id` - Xóa dự án (Admin)

### Contacts
- `GET /api/contacts` - Lấy tất cả liên hệ (Admin)
- `POST /api/contacts` - Gửi form liên hệ (gửi email tự động)
- `GET /api/contacts/:id` - Lấy liên hệ theo ID (Admin)
- `PUT /api/contacts/:id` - Cập nhật trạng thái liên hệ (Admin)
- `DELETE /api/contacts/:id` - Xóa liên hệ (Admin)

### Health Check
- `GET /api/health` - Kiểm tra trạng thái API

## 📝 Seed Data

Để thêm dữ liệu mẫu, bạn có thể sử dụng MongoDB Compass hoặc tạo script seed.

**Ví dụ seed script:**
```javascript
// backend/scripts/seed.js
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Post from '../models/Post.js';
import Project from '../models/Project.js';

dotenv.config();

// Connect và seed data...
```

## 🔒 Security Notes

- Trong production, nên thêm authentication middleware cho các routes admin
- Sử dụng JWT hoặc session-based authentication
- Validate và sanitize tất cả input
- Sử dụng HTTPS
- Rate limiting cho API endpoints

## 📦 Dependencies

- **express**: Web framework
- **mongoose**: MongoDB ODM
- **cors**: Cross-Origin Resource Sharing
- **dotenv**: Environment variables
- **nodemailer**: Email sending
- **express-validator**: Input validation

## 🛠️ Development

- **nodemon**: Auto-restart server khi code thay đổi

