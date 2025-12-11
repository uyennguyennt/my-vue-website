<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <div class="footer-about">
          <h3 class="footer-title">Về Tôi</h3>
          <p class="footer-text">Một lập trình viên đam mê công nghệ và sáng tạo, luôn tìm kiếm cơ hội để học hỏi và phát triển bản thân.</p>
          <div class="social-links">
            <a href="#" class="social-link" aria-label="Facebook">
              <i class="fab fa-facebook-f"></i>
            </a>
            <a href="#" class="social-link" aria-label="Twitter">
              <i class="fab fa-twitter"></i>
            </a>
            <a href="#" class="social-link" aria-label="LinkedIn">
              <i class="fab fa-linkedin-in"></i>
            </a>
            <a href="#" class="social-link" aria-label="GitHub">
              <i class="fab fa-github"></i>
            </a>
          </div>
        </div>
        
        <div class="footer-links">
          <h3 class="footer-title">Liên kết nhanh</h3>
          <ul class="footer-menu">
            <li v-for="(item, index) in navItems" :key="index">
              <router-link :to="item.path" class="footer-link">{{ item.name }}</router-link>
            </li>
          </ul>
        </div>
        
        <div class="footer-contact">
          <h3 class="footer-title">Liên hệ</h3>
          <ul class="contact-info">
            <li class="contact-item">
              <i class="fas fa-map-marker-alt"></i>
              <span>Đà Nẵng, Việt Nam</span>
            </li>
            <li class="contact-item">
              <i class="fas fa-envelope"></i>
              <a href="mailto:email@example.com">uyen94834@gmail.com</a>
            </li>
            <li class="contact-item">
              <i class="fas fa-phone-alt"></i>
              <a href="tel:+84123456789">+84 343 738 327</a>
            </li>
          </ul>
        </div>
      </div>
      
      <div class="footer-bottom">
        <p>&copy; {{ currentYear }} Portfolio. Đã đăng ký bản quyền.</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const currentYear = ref(new Date().getFullYear());

const navItems = [
  { name: 'Trang chủ', path: '/' },
  { name: 'Giới thiệu', path: '/about' },
  { name: 'Kỹ năng', path: '/skills' },
  { name: 'Dự án cá nhân', path: '/du-an-ca-nhan' },
  { name: 'Bài viết', path: '/bai-viet' },
  { name: 'Liên hệ', path: '/contact' },
];
</script>

<style scoped>
.footer {
  background: linear-gradient(135deg, #1e293b 0%, #0f172a 50%, #1a1f3a 100%);
  color: #1e293b;
  padding: 5rem 0 2rem;
  position: relative;
  border-top: 1px solid rgba(139, 92, 246, 0.2);
}

.footer::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 1px;
  background: linear-gradient(90deg, transparent 0%, rgba(167, 139, 250, 0.4) 50%, transparent 100%);
}

.footer-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 3rem;
  margin-bottom: 3rem;
}

.footer-title {
  font-size: 1.2rem;
  margin-bottom: 2rem;
  position: relative;
  padding-bottom: 1rem;
  font-weight: 700;
  color: #1e293b;
  letter-spacing: -0.3px;
}

.footer-title::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 40px;
  height: 3px;
  background: linear-gradient(90deg, #a78bfa 0%, #ec4899 50%, #f59e0b 100%);
  border-radius: 2px;
}

.footer-text {
  color:#475569;
  line-height: 1.8;
  margin-bottom: 2rem;
  font-size: 0.95rem;
}

.social-links {
  display: flex;
  gap: 1.2rem;
}

.social-link {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 45px;
  height: 45px;
  border-radius: 12px;
  background: rgba(167, 139, 250, 0.12);
  color: #a78bfa;
  font-size: 1.1rem;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border: 1px solid rgba(167, 139, 250, 0.2);
}

.social-link:hover {
  background: linear-gradient(135deg, #a78bfa 0%, #ec4899 50%, #f59e0b 100%);
  color: #ffffff;
  transform: translateY(-4px);
  border-color: transparent;
  box-shadow: 0 12px 30px rgba(167, 139, 250, 0.4);
}

.footer-menu {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.footer-link {
  color:#475569;
  text-decoration: none;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 500;
  font-size: 0.95rem;
}

.footer-link::before {
  content: '→';
  color: #a78bfa;
  opacity: 0;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  transform: translateX(-8px);
}

.footer-link:hover {
  color: #fcd34d;
}

.footer-link:hover::before {
  opacity: 1;
  transform: translateX(0);
}

.contact-info {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
}

.contact-item {
  display: flex;
  align-items: flex-start;
  gap: 1.2rem;
  color: #475569;
  line-height: 1.6;
  font-size: 0.95rem;
}

.contact-item i {
  color: #a78bfa;
  margin-top: 0.3rem;
  min-width: 24px;
  text-align: center;
  font-size: 1.1rem;
}

.contact-item a {
  color:    #7c3aed;
  text-decoration: none;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.contact-item a:hover {
  color: #fcd34d;
}

.footer-bottom {
  border-top: 1px solid rgba(139, 92, 246, 0.1);
  padding-top: 2rem;
  text-align: center;
  color: #64748b;
  font-size: 0.9rem;
  font-weight: 500;
}

/* Responsive styles */
@media (max-width: 768px) {
  .footer {
    padding: 4rem 0 1.5rem;
  }

  .footer-content {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }
  
  .footer-title {
    font-size: 1.1rem;
  }
  
  .footer-text {
    font-size: 0.9rem;
  }

  .social-link {
    width: 40px;
    height: 40px;
      color: #7c3aed
  }
}
</style>
