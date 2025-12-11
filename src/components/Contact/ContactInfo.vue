<template>
  <div class="contact-info">
    <div class="info-card">
      <h2 class="section-title">Thông tin liên hệ</h2>
      
      <p class="contact-text">
        Tôi luôn sẵn sàng lắng nghe các ý tưởng mới, cơ hội hợp tác hoặc chỉ muốn trò chuyện về công nghệ web.
      </p>

      <ul class="info-list">
        <li class="info-item">
          <div class="info-icon">
            <i class="fas fa-envelope"></i>
          </div>
          <div class="info-content">
            <span class="label">Email</span>
            <a href="mailto:uyen94834@gmail.com" class="value">uyen94834@gmail.com</a>
          </div>
        </li>

        <li class="info-item">
          <div class="info-icon">
            <i class="fas fa-phone-alt"></i>
          </div>
          <div class="info-content">
            <span class="label">Số điện thoại</span>
            <a href="tel:+84343738327" class="value">+84 343 738 327</a>
          </div>
        </li>

        <li class="info-item">
          <div class="info-icon">
            <i class="fas fa-map-marker-alt"></i>
          </div>
          <div class="info-content">
            <span class="label">Địa chỉ</span>
            <span class="value">Đà Nẵng, Việt Nam</span>
          </div>
        </li>

        <li class="info-item">
          <div class="info-icon">
            <i class="fas fa-clock"></i>
          </div>
          <div class="info-content">
            <span class="label">Thời gian phản hồi</span>
            <span class="value">24 - 48 giờ</span>
          </div>
        </li>
      </ul>

      <div class="divider"></div>

      <div class="social-section">
        <p class="social-title">Kết nối với tôi</p>
        <div class="social-links">
          <a href="https://facebook.com" target="_blank" rel="noopener" class="social-link" title="Facebook">
            <i class="fab fa-facebook-f"></i>
          </a>
          <a href="https://github.com" target="_blank" rel="noopener" class="social-link" title="GitHub">
            <i class="fab fa-github"></i>
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener" class="social-link" title="LinkedIn">
            <i class="fab fa-linkedin-in"></i>
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener" class="social-link" title="Twitter">
            <i class="fab fa-twitter"></i>
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
.contact-info {
  display: flex;
  flex-direction: column;
}

.info-card {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 2.5rem;
  box-shadow: 0 10px 35px rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(10px);
}

.section-title {
  font-size: 1.8rem;
  margin-bottom: 1rem;
  color: #eef2ff;
  font-weight: 700;
}

.contact-text {
  color: #cbd5e1;
  line-height: 1.8;
  margin-bottom: 2rem;
  font-size: 0.95rem;
}

.info-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.info-item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
}

.info-icon {
  width: 50px;
  height: 50px;
  border-radius: 12px;
  background: rgba(125, 211, 252, 0.12);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #7dd3fc;
  font-size: 1.3rem;
  flex-shrink: 0;
}

.info-content {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  flex: 1;
}

.label {
  font-weight: 700;
  color: #7dd3fc;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.value {
  color: #eef2ff;
  font-size: 1rem;
  text-decoration: none;
  transition: color 0.2s ease;
}

.value:hover {
  color: #7dd3fc;
}

.divider {
  height: 1px;
  background: rgba(255, 255, 255, 0.1);
  margin: 2rem 0;
}

.social-section {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.social-title {
  font-weight: 700;
  color: #eef2ff;
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin: 0;
}

.social-links {
  display: flex;
  gap: 1rem;
}

.social-link {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: rgba(125, 211, 252, 0.12);
  border: 1px solid rgba(125, 211, 252, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #7dd3fc;
  text-decoration: none;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.social-link:hover {
  background: rgba(125, 211, 252, 0.25);
  border-color: rgba(125, 211, 252, 0.4);
  color: #cfe9ff;
  transform: translateY(-4px);
}

@media (max-width: 576px) {
  .info-card {
    padding: 2rem;
  }
  
  .section-title {
    font-size: 1.5rem;
  }
  
  .info-icon {
    width: 44px;
    height: 44px;
  }
}
</style>
