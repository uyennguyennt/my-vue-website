# Hướng Dẫn Nhanh Cấu Hình Email

## 🎯 Mục Tiêu
Khi người dùng gửi form liên hệ, email sẽ được gửi đến: **uyen94834@gmail.com**

## ⚡ Các Bước Nhanh

### Bước 1: Tạo Gmail App Password

1. **Bật 2-Step Verification:**
   - Truy cập: https://myaccount.google.com/security
   - Bật "2-Step Verification" (nếu chưa bật)

2. **Tạo App Password:**
   - Truy cập: https://myaccount.google.com/apppasswords
   - Chọn:
     - **App:** Mail
     - **Device:** Other (Custom name)
     - **Name:** Portfolio API
   - Click **"Generate"**
   - **Copy password** (16 ký tự, ví dụ: `abcd efgh ijkl mnop`)

### Bước 2: Cập Nhật File .env

Mở file `backend/.env` và thêm/cập nhật:

```env
EMAIL_SERVICE=gmail
EMAIL_USER=uyen94834@gmail.com
EMAIL_PASS=abcdefghijklmnop
CONTACT_EMAIL=uyen94834@gmail.com
```

**Lưu ý:**
- Thay `abcdefghijklmnop` bằng App Password bạn vừa tạo
- Có thể bỏ dấu cách trong App Password (ví dụ: `abcdefghijklmnop` hoặc `abcd efgh ijkl mnop` đều được)

### Bước 3: Restart Backend

```powershell
# Dừng server (Ctrl+C)
npm run dev
```

### Bước 4: Test

1. Mở website: `http://localhost:5173/contact`
2. Điền form và submit
3. Kiểm tra email **uyen94834@gmail.com**
4. **Kiểm tra cả thư mục Spam** nếu không thấy trong Inbox

## ✅ Kiểm Tra Hoạt Động

Khi submit form, backend console sẽ hiển thị:

**Thành công:**
```
📧 Contact form submission received: { name: ..., email: ..., subject: ... }
✅ Email sent successfully to: uyen94834@gmail.com
```

**Lỗi:**
```
❌ Email sending error: [chi tiết lỗi]
```

## 🔍 Troubleshooting

### Không nhận được email
1. ✅ Kiểm tra backend console có lỗi không
2. ✅ Kiểm tra thư mục **Spam/Junk**
3. ✅ Kiểm tra App Password đã copy đúng chưa
4. ✅ Đảm bảo đã **restart backend** sau khi sửa `.env`

### Lỗi "Invalid login"
- Kiểm tra EMAIL_USER: `uyen94834@gmail.com`
- Kiểm tra EMAIL_PASS: App Password (không phải mật khẩu thường)

### Email được lưu nhưng không gửi
- Form vẫn lưu vào database thành công
- Chỉ phần gửi email bị lỗi
- Xem backend console để biết lỗi cụ thể

## 📝 File .env Mẫu

```env
PORT=5000
NODE_ENV=development

MONGODB_URI=mongodb://localhost:27017/portfolio

EMAIL_SERVICE=gmail
EMAIL_USER=uyen94834@gmail.com
EMAIL_PASS=your-16-char-app-password
CONTACT_EMAIL=uyen94834@gmail.com
```

---

**Sau khi cấu hình xong, submit form và kiểm tra email uyen94834@gmail.com!** 📧

