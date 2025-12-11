# Hướng Dẫn Từng Bước - Cấu Hình Email Gmail

## 🎯 Mục Tiêu
Khi có người gửi form liên hệ, bạn sẽ nhận email tại: **uyen94834@gmail.com**

---

## 📋 BƯỚC 1: Bật 2-Step Verification trên Gmail

### 1.1. Mở trình duyệt và đăng nhập Gmail
- Truy cập: https://gmail.com
- Đăng nhập với tài khoản: **uyen94834@gmail.com**

### 1.2. Vào phần Bảo mật
1. Click vào **ảnh đại diện** (góc trên bên phải)
2. Click **"Quản lý Tài khoản Google của bạn"**
3. Hoặc truy cập trực tiếp: https://myaccount.google.com

### 1.3. Bật 2-Step Verification
1. Ở menu bên trái, click **"Bảo mật"** (Security)
2. Tìm mục **"Xác minh 2 bước"** (2-Step Verification)
3. Click vào **"Bắt đầu"** (Get started) hoặc **"Bật"** (Turn on)
4. Làm theo hướng dẫn:
   - Nhập số điện thoại
   - Nhập mã xác minh được gửi đến điện thoại
   - Hoàn tất

**✅ Hoàn thành khi thấy:** "Xác minh 2 bước đã bật"

---

## 📋 BƯỚC 2: Tạo App Password

### 2.1. Truy cập App Passwords
Sau khi bật 2-Step Verification, có 2 cách:

**Cách 1:**
1. Vẫn ở trang https://myaccount.google.com/security
2. Tìm mục **"Mật khẩu ứng dụng"** (App passwords)
3. Click vào

**Cách 2:**
- Truy cập trực tiếp: https://myaccount.google.com/apppasswords

### 2.2. Tạo App Password mới
1. Nếu được hỏi, chọn tài khoản: **uyen94834@gmail.com**
2. Ở mục **"Chọn ứng dụng"** (Select app):
   - Chọn **"Thư"** (Mail)
3. Ở mục **"Chọn thiết bị"** (Select device):
   - Chọn **"Khác (Tên tùy chỉnh)"** (Other (Custom name))
   - Nhập tên: **Portfolio API**
4. Click **"Tạo"** (Generate)

### 2.3. Copy App Password
- Bạn sẽ thấy một mật khẩu 16 ký tự, ví dụ: `abcd efgh ijkl mnop`
- **Copy ngay** (chỉ hiển thị 1 lần!)
- Ví dụ: `abcd efgh ijkl mnop`

**✅ Lưu lại mật khẩu này để dùng ở bước sau**

---

## 📋 BƯỚC 3: Tạo File .env

### 3.1. Mở thư mục backend
```powershell
cd D:\asmfw\vite-project\backend
```

### 3.2. Tạo file .env
```powershell
# Kiểm tra xem file .env đã có chưa
ls .env
```

Nếu chưa có, tạo file:
```powershell
# Tạo file .env
New-Item .env
```

### 3.3. Mở file .env và thêm nội dung

Mở file `.env` bằng Notepad hoặc VS Code và thêm:

```env
PORT=5000
NODE_ENV=development

MONGODB_URI=mongodb://localhost:27017/portfolio

EMAIL_SERVICE=gmail
EMAIL_USER=uyen94834@gmail.com
EMAIL_PASS=abcd efgh ijkl mnop
CONTACT_EMAIL=uyen94834@gmail.com
```

**Lưu ý quan trọng:**
- Thay `abcd efgh ijkl mnop` bằng App Password bạn vừa copy ở Bước 2
- Có thể bỏ dấu cách: `abcdefghijklmnop` (cả 2 cách đều được)

**Ví dụ file .env hoàn chỉnh:**
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/portfolio
EMAIL_SERVICE=gmail
EMAIL_USER=uyen94834@gmail.com
EMAIL_PASS=abcdefghijklmnop
CONTACT_EMAIL=uyen94834@gmail.com
```

### 3.4. Lưu file
- Lưu file `.env`
- Đảm bảo file nằm trong thư mục `backend`

---

## 📋 BƯỚC 4: Restart Backend Server

### 4.1. Dừng server hiện tại (nếu đang chạy)
- Mở terminal chạy backend
- Nhấn **Ctrl + C** để dừng

### 4.2. Chạy lại server
```powershell
cd D:\asmfw\vite-project\backend
npm run dev
```

### 4.3. Kiểm tra
Bạn sẽ thấy:
```
✅ Connected to MongoDB
🚀 Server is running on port 5000
📍 API URL: http://localhost:5000/api
```

**Nếu thấy cảnh báo về email:**
```
⚠️ Email not configured...
```
→ Có nghĩa là file `.env` chưa được load đúng, kiểm tra lại file `.env`

---

## 📋 BƯỚC 5: Test Gửi Email

### 5.1. Mở website
- Truy cập: `http://localhost:5173/contact`

### 5.2. Điền form
- **Họ và tên:** Test User
- **Email:** test@gmail.com
- **Chủ đề:** Test Email
- **Nội dung:** Đây là test gửi email

### 5.3. Submit form

### 5.4. Kiểm tra Backend Console
Bạn sẽ thấy một trong các trường hợp:

**✅ Thành công:**
```
📧 Contact form submission received: { name: 'Test User', ... }
✅ Email sent successfully to: uyen94834@gmail.com
```

**❌ Lỗi:**
```
❌ Email sending error: Invalid login
```
→ Kiểm tra lại App Password trong file `.env`

### 5.5. Kiểm tra Email
1. Mở Gmail: https://gmail.com
2. Đăng nhập: **uyen94834@gmail.com**
3. Kiểm tra **Inbox**
4. Nếu không thấy, kiểm tra **Spam/Junk**

Email sẽ có:
- **Subject:** `[Portfolio Contact] Test Email`
- **From:** uyen94834@gmail.com
- **To:** uyen94834@gmail.com
- **Nội dung:** Thông tin form liên hệ

---

## 🔍 Kiểm Tra Nhanh

### Checklist:
- [ ] Đã bật 2-Step Verification trên Gmail
- [ ] Đã tạo App Password (16 ký tự)
- [ ] Đã tạo file `.env` trong thư mục `backend`
- [ ] File `.env` có đầy đủ:
  - [ ] EMAIL_USER=uyen94834@gmail.com
  - [ ] EMAIL_PASS=[app-password]
  - [ ] CONTACT_EMAIL=uyen94834@gmail.com
- [ ] Đã restart backend server
- [ ] Backend console không có lỗi email

---

## 🐛 Nếu Vẫn Không Được

### Kiểm tra 1: File .env có đúng không?
```powershell
cd backend
cat .env
# hoặc
type .env
```

Phải thấy:
```
EMAIL_USER=uyen94834@gmail.com
EMAIL_PASS=...
CONTACT_EMAIL=uyen94834@gmail.com
```

### Kiểm tra 2: Backend console có lỗi gì?
- Xem terminal chạy `npm run dev`
- Tìm dòng có `❌ Email sending error`
- Đọc chi tiết lỗi

### Kiểm tra 3: App Password đúng chưa?
- Phải là App Password (16 ký tự)
- KHÔNG phải mật khẩu Gmail thường
- Phải tạo sau khi bật 2-Step Verification

### Kiểm tra 4: Email có trong Spam không?
- Mở Gmail
- Kiểm tra thư mục **Spam** hoặc **Thư rác**

---

## 💡 Tips

1. **App Password có dấu cách:** Có thể giữ nguyên hoặc bỏ dấu cách, cả 2 đều được
2. **Test với email của chính mình:** Thử gửi form với email uyen94834@gmail.com để test
3. **Xem logs:** Luôn kiểm tra backend console để biết lỗi cụ thể

---

## ✅ Kết Quả Mong Đợi

Sau khi hoàn thành tất cả các bước:
- ✅ Form liên hệ lưu vào database
- ✅ Email tự động gửi đến **uyen94834@gmail.com**
- ✅ Bạn nhận được email thông báo mỗi khi có form mới

**Chúc bạn thành công!** 🎉

