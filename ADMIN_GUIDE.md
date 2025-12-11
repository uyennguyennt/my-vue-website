# Hướng Dẫn Quản Lý Liên Hệ

## 📍 Cách Truy Cập Trang Quản Lý

Sau khi form liên hệ được gửi thành công, bạn có thể xem và quản lý các liên hệ đã nhận được.

### Cách 1: Qua Menu Navigation
1. Mở website
2. Click vào menu **"Quản lý"** ở thanh navigation (màu tím)
3. Hoặc truy cập trực tiếp: `http://localhost:5173/admin/contacts`

### Cách 2: Truy Cập Trực Tiếp
Mở browser và truy cập:
```
http://localhost:5173/admin/contacts
```

## 📋 Chức Năng Trang Quản Lý

### 1. Xem Danh Sách Liên Hệ
- Hiển thị tất cả các liên hệ đã nhận được
- Sắp xếp theo thời gian (mới nhất trước)
- Hiển thị trạng thái: Mới, Đã đọc, Đã phản hồi

### 2. Thông Tin Hiển Thị
Mỗi liên hệ hiển thị:
- **Họ và tên**
- **Email** (có thể click để gửi email)
- **Chủ đề**
- **Nội dung**
- **Thời gian gửi**
- **Trạng thái** (Mới/Đã đọc/Đã phản hồi)
- **Trạng thái email** (Đã gửi email hay chưa)

### 3. Các Thao Tác

#### Phản Hồi Email
- Click nút **"Phản hồi"**
- Sẽ mở ứng dụng email mặc định với:
  - To: Email của người gửi
  - Subject: "Re: [Chủ đề của họ]"

#### Đánh Dấu Đã Đọc
- Click **"Đánh dấu đã đọc"** để đổi trạng thái từ "Mới" sang "Đã đọc"
- Liên hệ mới sẽ có viền màu xanh bên trái

#### Xóa Liên Hệ
- Click **"Xóa"** để xóa liên hệ khỏi database
- Có xác nhận trước khi xóa

#### Làm Mới
- Click nút **"Làm mới"** để tải lại danh sách liên hệ mới nhất

## 🔍 Trạng Thái Liên Hệ

- **Mới** (màu xanh): Liên hệ chưa được xem
- **Đã đọc** (màu xanh lá): Đã xem nhưng chưa phản hồi
- **Đã phản hồi** (màu tím): Đã gửi email phản hồi

## 📧 Email Notification

Khi form được submit:
1. Dữ liệu được lưu vào MongoDB
2. Email tự động được gửi đến email của bạn (nếu đã cấu hình)
3. Trạng thái `emailSent` được cập nhật

## 🔒 Bảo Mật

**Lưu ý:** Trang admin hiện tại chưa có authentication. Trong production, bạn nên:
- Thêm đăng nhập/authentication
- Chỉ cho phép admin truy cập
- Sử dụng JWT hoặc session-based auth

## 💡 Tips

1. **Kiểm tra email:** Nếu đã cấu hình email trong `.env`, bạn sẽ nhận được email mỗi khi có form mới
2. **Database:** Tất cả liên hệ được lưu trong MongoDB collection `contacts`
3. **Xem trực tiếp trong DB:** Có thể dùng MongoDB Compass để xem dữ liệu

## 🐛 Troubleshooting

### Không thấy liên hệ nào
- Kiểm tra backend đang chạy
- Kiểm tra MongoDB đã kết nối
- Kiểm tra có liên hệ nào trong database chưa

### Không thể cập nhật/xóa
- Kiểm tra backend API đang chạy
- Xem console để kiểm tra lỗi
- Đảm bảo ID của liên hệ đúng

---

**Trang quản lý sẵn sàng sử dụng!** 🎉

