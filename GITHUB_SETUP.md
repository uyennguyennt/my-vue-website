# Hướng Dẫn Push Code Lên GitHub

## 📋 Bước 1: Tạo Repository trên GitHub

1. Đăng nhập vào GitHub: https://github.com
2. Click nút **"New"** hoặc **"+"** → **"New repository"**
3. Điền thông tin:
   - **Repository name**: `portfolio-website` (hoặc tên bạn muốn)
   - **Description**: "Portfolio Website - Vue 3 + Node.js + MongoDB"
   - **Visibility**: Public hoặc Private
   - **KHÔNG** tích "Initialize with README" (vì đã có code)
4. Click **"Create repository"**

## 📋 Bước 2: Khởi tạo Git trong dự án

Mở terminal/PowerShell tại thư mục `vite-project`:

```bash
# Khởi tạo git repository
git init

# Thêm tất cả files
git add .

# Commit lần đầu
git commit -m "Initial commit: Portfolio website with Vue 3 frontend and Node.js backend"
```

## 📋 Bước 3: Kết nối với GitHub

```bash
# Thêm remote repository (thay YOUR_USERNAME và REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# Đổi tên branch chính thành main (nếu cần)
git branch -M main

# Push code lên GitHub
git push -u origin main
```

## 📋 Bước 4: Tạo .gitignore (nếu chưa có)

Đảm bảo file `.gitignore` có các nội dung sau:

```gitignore
# Dependencies
node_modules/
package-lock.json

# Environment variables
.env
.env.local
.env.*.local

# Build outputs
dist/
build/
*.log

# IDE
.vscode/
.idea/
*.swp
*.swo

# OS
.DS_Store
Thumbs.db

# MongoDB
*.db
```

## 📋 Bước 5: Tạo README cho GitHub

File `README.md` đã có sẵn, nhưng bạn có thể thêm:

- Screenshots của ứng dụng
- Demo link (nếu deploy)
- Technologies used
- Features

## 📋 Bước 6: Commit và Push thường xuyên

```bash
# Xem status
git status

# Thêm files đã thay đổi
git add .

# Commit với message mô tả
git commit -m "Add: Feature description"

# Push lên GitHub
git push
```

## 📋 Bước 7: Tạo các Branch (Tùy chọn)

```bash
# Tạo branch mới
git checkout -b feature/new-feature

# Làm việc trên branch
# ... code changes ...

# Commit
git add .
git commit -m "Add new feature"

# Push branch
git push -u origin feature/new-feature

# Merge vào main
git checkout main
git merge feature/new-feature
```

## 📝 Lưu Ý Quan Trọng

### ⚠️ KHÔNG commit file .env
- File `.env` chứa thông tin nhạy cảm (passwords, API keys)
- Đã được thêm vào `.gitignore`
- Chỉ commit `env.example.txt` hoặc `.env.example`

### ✅ Nên commit
- Source code
- Documentation
- Configuration files (không chứa secrets)
- Package.json

### 📦 File Structure trên GitHub

Repository sẽ có cấu trúc:
```
portfolio-website/
├── backend/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── server.js
│   ├── package.json
│   ├── env.example.txt
│   └── README.md
├── src/
│   ├── assets/
│   ├── components/
│   ├── pages/
│   ├── services/
│   └── ...
├── package.json
├── README.md
├── SETUP_GUIDE.md
└── ...
```

## 🎯 Checklist Trước Khi Push

- [ ] Đã tạo `.gitignore` và thêm `.env`
- [ ] Đã xóa hoặc không commit file nhạy cảm
- [ ] Đã test ứng dụng chạy được
- [ ] Đã cập nhật README.md
- [ ] Code đã được format và clean
- [ ] Đã commit tất cả files cần thiết

## 🚀 Sau Khi Push

1. **Chia sẻ link GitHub** trong bài nộp
2. **Thêm mô tả** về dự án trong GitHub repository
3. **Thêm tags** nếu cần: `vue3`, `nodejs`, `mongodb`, `portfolio`
4. **Tạo Releases** nếu muốn đánh dấu version

## 📚 Tài Liệu Tham Khảo

- Git Documentation: https://git-scm.com/doc
- GitHub Guides: https://guides.github.com
- Git Cheat Sheet: https://education.github.com/git-cheat-sheet-education.pdf

---

**Chúc bạn thành công!** 🎉

