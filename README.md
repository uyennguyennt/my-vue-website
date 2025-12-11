# Portfolio Website - Nguyễn Thị Tố Uyên

Ứng dụng web portfolio cá nhân được xây dựng với Vue 3, Bootstrap và các công nghệ web hiện đại.

## 🚀 Yêu cầu kỹ thuật

### Frontend
- **Vue 3** - Framework JavaScript
- **Bootstrap 5** - Framework CSS
- **Vue Router** - Routing
- **TypeScript** - Type safety
- **Vite** - Build tool

### Backend (Giai đoạn 2) ✅
- **Node.js + Express** - Backend API
- **MongoDB** - Database
- **Nodemailer** - Email service

## 📋 Chức năng

### 1. Trang chủ (`/`)
- Thông tin cá nhân cơ bản
- Học vấn
- Kinh nghiệm làm việc
- Skills (cứng + mềm)
- Một số bài viết nổi bật (từ API)

### 2. Trang Thông tin cá nhân chi tiết (`/about`)
- Thông tin cá nhân đầy đủ
- Gallery hình ảnh liên quan

### 3. Trang Kỹ năng (`/skills`)
- Thông tin về học vấn
- Kỹ năng mềm
- Kinh nghiệm làm việc
- Dự án cá nhân (từ API) với đầy đủ thông tin

### 4. Trang Dự án cá nhân (`/du-an-ca-nhan`)
- Danh sách các dự án đã thực hiện (từ API)

### 5. Trang Danh sách bài viết (`/bai-viet`)
- Các bài viết về lập trình/công nghệ (từ API)
- Click vào bài viết để xem chi tiết

### 6. Trang Chi tiết bài viết (`/bai-viet/:slug`)
- Hiển thị nội dung đầy đủ của bài viết (từ API)

### 7. Trang Liên hệ (`/contact`)
- Form để người dùng để lại thông tin liên hệ/hợp tác
- Gửi email về email cá nhân (qua API) ✅

## 🏗️ Cấu trúc dự án

```
vite-project/
├── backend/              # Backend API (Node.js + Express + MongoDB)
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   ├── server.js        # Server entry point
│   └── package.json
├── src/
│   ├── assets/          # Tài nguyên tĩnh
│   ├── components/      # Components tái sử dụng
│   ├── pages/           # Các trang chính
│   ├── services/        # API services
│   ├── App.vue
│   └── main.ts
└── package.json
```

## 🛠️ Cài đặt và chạy

### Frontend

#### Yêu cầu
- Node.js >= 16.x
- npm hoặc yarn

#### Cài đặt dependencies
```bash
npm install
```

#### Cấu hình môi trường
1. Copy file `.env.example` thành `.env`:
```bash
cp .env.example .env
```

2. Cập nhật `VITE_API_URL` trong file `.env` (mặc định: `http://localhost:5000/api`)

#### Chạy development server
```bash
npm run dev
```

Ứng dụng sẽ chạy tại `http://localhost:5173`

#### Build cho production
```bash
npm run build
```

### Backend

Xem hướng dẫn chi tiết trong `backend/README.md`

#### Tóm tắt:
```bash
cd backend
npm install
cp env.example.txt .env
# Cập nhật các biến môi trường trong .env
npm run dev
```

Server sẽ chạy tại `http://localhost:5000`

## 📦 Giai đoạn phát triển

### Giai đoạn 1: Giao diện ✅
- [x] Tất cả các trang đã có giao diện hoàn chỉnh
- [x] Responsive design
- [x] Dữ liệu mẫu

### Giai đoạn 2: Tương tác với API/Database ✅
- [x] Backend API với Node.js + Express + MongoDB
- [x] API endpoints cho CRUD operations
- [x] Kết nối Frontend với Backend
- [x] Form liên hệ gửi email tự động
- [x] Tất cả dữ liệu được lấy từ API

## 📡 API Endpoints

### Posts
- `GET /api/posts` - Lấy tất cả bài viết
- `GET /api/posts/:slug` - Lấy bài viết theo slug

### Projects
- `GET /api/projects` - Lấy tất cả dự án
- `GET /api/projects/featured` - Lấy dự án nổi bật

### Contacts
- `POST /api/contacts` - Gửi form liên hệ (gửi email tự động)

Xem chi tiết trong `backend/README.md`

## 📝 Ghi chú

- Frontend tự động fallback về mock data nếu API không khả dụng
- Form liên hệ sẽ gửi email tự động khi submit (cần cấu hình email trong backend)
- Tất cả dữ liệu được lưu trong MongoDB

## 📄 License

Dự án này được tạo cho mục đích học tập và portfolio cá nhân.

## 👤 Tác giả

**Nguyễn Thị Tố Uyên**
- Email: uyen94834@gmail.com
- Phone: +84 343 738 327
- Địa chỉ: Đà Nẵng, Việt Nam
cd backend
npm install
cp env.example.txt .env
# Cập nhật .env với MongoDB URI và email config
npm run seed  # (Tùy chọn) Thêm dữ liệu mẫu
npm run dev
