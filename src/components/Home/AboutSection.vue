<template>
<section id="about" class="section">
  <div class="container">
    <div class="section-head">
      <h2 class="section-title">Về Tôi</h2>
      <p class="section-subtitle">
        Full-stack developer yêu thích UI/UX, hiệu năng và trải nghiệm mượt mà.
      </p>
    </div>
    <div class="about-content glass">
      <div class="about-image">
        <img src="@/assets/images/profile.svg" alt="About Me" />
      </div>
      <div class="about-info">
        <p>
          <strong>Kinh nghiệm:</strong> Frontend (HTML, CSS, JavaScript, Vue.js) & Backend (PHP, NodeJS),
          ưu tiên tối ưu hiệu năng và trải nghiệm người dùng.
        </p>
        <p><strong>Phong cách:</strong> Tỉ mỉ, sáng tạo, luôn học nhanh công nghệ mới.</p>
        <p><strong>Mục tiêu:</strong> Xây dựng sản phẩm giá trị, dễ bảo trì, nâng cấp.</p>
        <div class="about-info-grid">
          <div class="info-item">
            <span class="info-label">Tên:</span>
            <span class="info-value">Nguyễn Thị Tố Uyên</span>
          </div>
          <div class="info-item">
            <span class="info-label">Email:</span>
            <span class="info-value">uyen94834@gmail.com</span>
          </div>
          <div class="info-item">
            <span class="info-label">Số điện thoại:</span>
            <span class="info-value">+84 343738327</span>
          </div>
          <div class="info-item">
            <span class="info-label">Địa chỉ:</span>
            <span class="info-value">Đà Nẵng, Việt Nam</span>
          </div>
        </div>
        <div class="cta-row">
          <router-link to="/contact" class="btn btn-primary">Liên hệ hợp tác</router-link>
          <router-link to="/gioi-thieu" class="btn btn-outline">Xem chi tiết</router-link>
        </div>
      </div>
    </div>
  </div>
</section>
</template>

<style scoped>
.section {
  padding: 5rem 0;
  background: linear-gradient(135deg, #0b1021 0%, #0f172a 100%);
}

.section-head {
  text-align: center;
  margin-bottom: 3.5rem;
}

.section-title {
  position: relative;
  font-size: 2.5rem;
  color: #eef2ff;
  margin-bottom: 1rem;
  font-weight: 800;
  letter-spacing: -0.5px;
}

.section-title::after {
  content: '';
  display: block;
  width: 60px;
  height: 4px;
  background: linear-gradient(90deg, #2563eb 0%, #7dd3fc 100%);
  margin: 0.8rem auto 0;
  border-radius: 2px;
}

.section-subtitle {
  color: #cbd5e1;
  max-width: 700px;
  margin: 0 auto;
  line-height: 1.65;
  font-size: 1.05rem;
}

.about-content {
  display: grid;
  grid-template-columns: 1fr 1.35fr;
  gap: 3rem;
  align-items: center;
  margin-top: 3rem;
  padding: 3rem;
  border-radius: 20px;
  background: rgba(15, 23, 42, 0.5);
  border: 1px solid rgba(125, 211, 252, 0.15);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.35);
  backdrop-filter: blur(12px);
}

.about-image {
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(125, 211, 252, 0.2);
}

.about-image img {
  width: 100%;
  height: auto;
  display: block;
  transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

.about-image:hover img {
  transform: scale(1.06);
}

.about-info {
  color: #cbd5e1;
  line-height: 1.8;
}

.about-info p {
  margin-bottom: 1.25rem;
  color: #cbd5e1;
  font-size: 1rem;
}

.about-info strong {
  color: #7dd3fc;
  font-weight: 600;
}

.about-info-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
  margin: 2rem 0;
  padding: 2rem;
  background: rgba(125, 211, 252, 0.05);
  border-radius: 12px;
  border: 1px solid rgba(125, 211, 252, 0.1);
}

.info-item {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.info-label {
  color: #7dd3fc;
  font-weight: 600;
  font-size: 0.9rem;
}

.info-value {
  color: #e2e8f0;
  font-size: 0.95rem;
}

.cta-row {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  margin-top: 2rem;
}

.btn {
  padding: 0.9rem 2rem;
  border-radius: 10px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.btn.btn-primary {
  background: linear-gradient(135deg, #2563eb 0%, #3b82f6 100%);
  color: #ffffff;
  border: 1px solid rgba(37, 99, 235, 0.5);
}

.btn.btn-primary:hover {
  background: linear-gradient(135deg, #1d4ed8 0%, #2563eb 100%);
  transform: translateY(-2px);
  box-shadow: 0 12px 30px rgba(37, 99, 235, 0.35);
}

.btn.btn-outline {
  background: rgba(125, 211, 252, 0.08);
  color: #7dd3fc;
  border: 1px solid rgba(125, 211, 252, 0.3);
}

.btn.btn-outline:hover {
  background: rgba(125, 211, 252, 0.15);
  border-color: rgba(125, 211, 252, 0.5);
  transform: translateY(-2px);
}

@media (max-width: 992px) {
  .section {
    padding: 4rem 0;
  }

  .section-title {
    font-size: 2rem;
  }

  .about-content {
    grid-template-columns: 1fr;
    text-align: center;
    padding: 2.5rem;
    gap: 2rem;
  }

  .about-info-grid {
    grid-template-columns: 1fr;
    text-align: left;
    margin: 1.5rem auto;
  }

  .cta-row {
    justify-content: center;
  }
}

@media (max-width: 576px) {
  .section-title {
    font-size: 1.6rem;
  }

  .about-content {
    padding: 1.5rem;
  }

  .cta-row {
    flex-direction: column;
  }

  .btn {
    width: 100%;
    justify-content: center;
  }
}
</style>

