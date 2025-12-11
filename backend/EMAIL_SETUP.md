# Hướng Dẫn Cấu Hình Email (Gmail)

## 📧 Tại Sao Không Nhận Được Email?

Có thể do:
1. Chưa cấu hình email trong file `.env`
2. Gmail App Password chưa được tạo đúng
3. Email service chưa hoạt động

## 🔧 Cách Cấu Hình Email Gmail

### Bước 1: Bật 2-Step Verification

1. Truy cập: https://myaccount.google.com/security
2. Tìm mục **"2-Step Verification"**
3. Click **"Get started"** hoặc **"Turn on"**
4. Làm theo hướng dẫn để bật 2-Step Verification
   - Nhập số điện thoại
   - Xác nhận mã OTP
   - Hoàn tất

### Bước 2: Tạo App Password

1. Sau khi bật 2-Step Verification, truy cập:
   ```
   https://myaccount.google.com/apppasswords
   ```

2. Nếu không thấy link, làm theo:
   - Vào: https://myaccount.google.com/security
   - Tìm **"App passwords"** (mật khẩu ứng dụng)
   - Click vào

3. Tạo App Password:
   - **Select app:** Chọn "Mail"
   - **Select device:** Chọn "Other (Custom name)"
   - **Name:** Nhập "Portfolio API" (hoặc tên bất kỳ)
   - Click **"Generate"**

4. Copy password được tạo (16 ký tự, có dấu gạch ngang)
   - Ví dụ: `abcd efgh ijkl mnop`
   - **Lưu ý:** Chỉ hiển thị 1 lần, hãy copy ngay!

### Bước 3: Cập Nhật File .env

Mở file `backend/.env` và cập nhật:

```env
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=abcdefghijklmnop
CONTACT_EMAIL=your-email@gmail.com
```

**Lưu ý quan trọng:**
- `EMAIL_USER`: Email Gmail của bạn
- `EMAIL_PASS`: App Password vừa tạo (16 ký tự, KHÔNG có dấu cách)
- `CONTACT_EMAIL`: Email nhận thông báo (thường giống EMAIL_USER)

### Bước 4: Restart Backend Server

Sau khi cập nhật `.env`:

```powershell
# Dừng server (Ctrl+C)
# Chạy lại:
npm run dev
```

## ✅ Kiểm Tra Email Hoạt Động

### Cách 1: Submit Form Liên Hệ

1. Mở website: `http://localhost:5173/contact`
2. Điền form và submit
3. Kiểm tra email inbox (có thể trong thư mục Spam)

### Cách 2: Kiểm Tra Backend Console

Khi submit form, backend console sẽ hiển thị:

**Nếu thành công:**
```
📧 Contact form submission received: { name: ..., email: ..., subject: ... }
✅ Email sent successfully
```

**Nếu lỗi:**
```
📧 Contact form submission received: { ... }
❌ Email sending error: [chi tiết lỗi]
```

## 🐛 Troubleshooting

### Lỗi: "Invalid login"
- **Nguyên nhân:** App Password sai hoặc EMAIL_USER sai
- **Giải pháp:** 
  - Kiểm tra lại App Password (không có dấu cách)
  - Kiểm tra EMAIL_USER đúng chưa

### Lỗi: "Less secure app access"
- **Nguyên nhân:** Gmail đã tắt "Less secure app access"
- **Giải pháp:** Sử dụng App Password (không dùng mật khẩu thường)

### Không thấy email
- Kiểm tra thư mục **Spam/Junk**
- Kiểm tra backend console có lỗi không
- Kiểm tra EMAIL_USER và EMAIL_PASS trong `.env`

### Email được lưu nhưng không gửi
- Form vẫn lưu vào database thành công
- Chỉ có phần gửi email bị lỗi
- Kiểm tra logs trong backend console

## 📝 Ví Dụ File .env

```env
# Server
PORT=5000
NODE_ENV=development

# MongoDB
MONGODB_URI=mongodb://localhost:27017/portfolio

# Email (Gmail)
EMAIL_SERVICE=gmail
EMAIL_USER=uyen94834@gmail.com
EMAIL_PASS=abcd efgh ijkl mnop
CONTACT_EMAIL=uyen94834@gmail.com
```

**Lưu ý:** App Password có thể có dấu cách, nhưng khi copy vào `.env`, bạn có thể:
- Giữ nguyên dấu cách: `abcd efgh ijkl mnop`
- Hoặc bỏ dấu cách: `abcdefghijklmnop`

Cả 2 cách đều được Gmail chấp nhận.

## 🔍 Kiểm Tra Nhanh

1. **File .env có tồn tại?**
   ```powershell
   cd backend
   ls .env
   ```

2. **Email config có đúng?**
   - EMAIL_USER: Email Gmail của bạn
   - EMAIL_PASS: App Password (16 ký tự)
   - CONTACT_EMAIL: Email nhận thông báo

3. **Backend đã restart?**
   - Sau khi sửa `.env`, phải restart server

4. **2-Step Verification đã bật?**
   - Phải bật mới tạo được App Password

## 💡 Tips

- **Test email:** Thử với email của chính bạn trước
- **Check Spam:** Email có thể vào thư mục Spam
- **Logs:** Luôn kiểm tra backend console để xem lỗi cụ thể

---

**Sau khi cấu hình xong, submit form lại và kiểm tra email!** 📧

