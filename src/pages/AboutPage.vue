<template>
  <div class="about-page">
    <section class="page-hero">
      <div class="container hero-grid">
        <div class="hero-copy">
          <p class="pill">Portfolio · About</p>
          <h1 class="hero-title">{{ hero.title }}</h1>
          <p class="hero-subtitle">{{ hero.subtitle }}</p>
          <div class="hero-actions">
            <router-link to="/contact" class="btn btn-primary">Liên hệ hợp tác</router-link>
            <router-link to="/bai-viet" class="btn btn-ghost">Xem bài viết</router-link>
          </div>
          <div class="hero-tags">
            <span class="chip" v-for="tag in tags" :key="tag">{{ tag }}</span>
          </div>
        </div>

        <div class="hero-card glass">
          <div class="card-head">
            <div>
              <p class="label">Họ và tên</p>
              <p class="value">Nguyễn Thị Tố Uyên</p>
            </div>
            <div class="status">Open to work</div>
          </div>
          <div class="card-grid">
            <div>
              <p class="label">Vị trí mong muốn</p>
              <p class="value">Web / Full-Stack Developer</p>
            </div>
            <div>
              <p class="label">Email</p>
              <p class="value">uyen94834@gmail.com</p>
            </div>
            <div>
              <p class="label">Điện thoại</p>
              <p class="value">+84 343 738 327</p>
            </div>
            <div>
              <p class="label">Địa chỉ</p>
              <p class="value">Đà Nẵng, Việt Nam</p>
            </div>
            <div>
              <p class="label">Học vấn</p>
              <p class="value">CĐ Thiết kế Website & LT Web, FPT Polytechnic</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container about-grid">
        <div class="about-card glass">
          <h2 class="section-title">Giới thiệu</h2>
          <p class="about-text" v-for="(text, i) in introText" :key="i">
            {{ text }}
          </p>
        </div>

        <div class="about-card glass">
          <h2 class="section-title">Điểm nổi bật</h2>
          <ul class="bullet-list">
            <li v-for="(item, i) in highlights" :key="i">{{ item }}</li>
          </ul>
        </div>
      </div>
    </section>
     <!-- GALLERY -->
    <section class="section">
      <div class="container">
        <h2 class="section-title">Gallery hình ảnh</h2>
        <Gallery :images="galleryImages" />
      </div>
    </section>
  </div>
</template>

<script setup>
  import Gallery from '@/components/About/Gallery.vue'

const hero = {
  title: 'Thông tin chi tiết & hành trình',
  subtitle:
    'Full-stack developer yêu thích UI/UX, hiệu năng và trải nghiệm người dùng. Luôn học nhanh công nghệ mới: Vue 3, Node.js, Laravel, MongoDB.',
}

const tags = ['Vue 3', 'Node.js', 'RESTful API', 'MongoDB']

const introText = [
  'Tôi là sinh viên Web Developer tại FPT Polytechnic Đà Nẵng. Đã xây dựng nhiều dự án cá nhân (bán hàng, portfolio, blog), chú trọng tối ưu hiệu năng và trải nghiệm người dùng.',
  'Thế mạnh: tỉ mỉ, tự học nhanh, làm việc nhóm tốt. Công nghệ yêu thích: Vue 3, Node.js, Express, MongoDB, Laravel. Mục tiêu: tạo ra sản phẩm giá trị, dễ bảo trì, dễ mở rộng.',
]

const highlights = [
  'Frontend: Vue 3, Composition API, SPA tối ưu.',
  'Backend: Node.js/Express, REST API, xác thực cơ bản.',
  'Database: MongoDB, Mongoose; MySQL cơ bản.',
  'UI/UX: ưu tiên tối giản, responsive, hiệu ứng nhẹ.',
  'Quy trình: Git/GitHub, phân tách component, logging & states.',
]
const galleryImages = [
  "https://images.careerviet.vn/content/images/chuyen-doc-hai-may-tinh-careerbuilder.jpg",
  "https://storage.googleapis.com/ops-shopee-files-live/live/shopee-blog/2021/06/meo-lam-viec-tai-nha-1.jpg",
  "https://medlatec.vn/media/10890/content/20210521_dieu-chinh-tu-the-ngoi-dung-khi-lam-viec.jpg",

]
</script>

<style scoped>
.about-page {
  margin-top: 70px;
  background: #0b1021;
  color: #e2e8f0;
}
.page-hero {
  position: relative;
  overflow: hidden;
  padding: 120px 0 90px;
  background: radial-gradient(circle at 20% 20%, rgba(13, 110, 253, 0.16), transparent 40%),
              radial-gradient(circle at 80% 0%, rgba(125, 211, 252, 0.16), transparent 35%),
              radial-gradient(circle at 60% 80%, rgba(168, 85, 247, 0.18), transparent 38%),
              linear-gradient(135deg, #0c1224 0%, #0f172a 60%, #0b1021 100%);
}
.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(320px, 0.9fr);
  gap: 2.5rem;
  align-items: center;
}
.hero-copy .pill {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.45rem 0.9rem;
  border-radius: 999px;
  background: rgba(125, 211, 252, 0.14);
  border: 1px solid rgba(125, 211, 252, 0.25);
  color: #cfe9ff;
  font-weight: 600;
  margin-bottom: 0.9rem;
}
.hero-title {
  font-size: clamp(2.2rem, 3vw, 3.2rem);
  font-weight: 800;
  line-height: 1.15;
  margin-bottom: 0.8rem;
  color: #eef2ff;
}
.hero-subtitle {
  font-size: 1.05rem;
  color: #cbd5e1;
  line-height: 1.7;
  max-width: 720px;
  margin-bottom: 1.4rem;
}
.hero-actions {
  display: flex;
  gap: 0.8rem;
  flex-wrap: wrap;
  margin-bottom: 1rem;
}
.btn-ghost {
  padding: 0.85rem 1.6rem;
  border-radius: 10px;
  border: 1px solid rgba(255,255,255,0.25);
  color: #e2e8f0;
  background: transparent;
  transition: all 0.25s ease;
}
.btn-ghost:hover {
  background: rgba(255,255,255,0.08);
  color: #7dd3fc;
}
.hero-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.5rem;
}
.chip {
  padding: 0.35rem 0.75rem;
  border-radius: 999px;
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.12);
  color: #cbd5e1;
  font-weight: 600;
}

.section {
  padding: 4.5rem 0;
}

.about-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 1.5rem;
}

.about-card {
  border-radius: 16px;
  padding: 1.8rem;
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.08);
  box-shadow: 0 18px 45px rgba(0,0,0,0.35);
}

.section-title {
  font-size: 1.75rem;
  margin-bottom: 1rem;
  color: #e2e8f0;
}

.about-text {
  color: #cbd5e1;
  line-height: 1.7;
  margin-bottom: 1rem;
}

.bullet-list {
  padding-left: 1rem;
  color: #cbd5e1;
  line-height: 1.7;
}

.bullet-list li {
  margin-bottom: 0.35rem;
}

.hero-card.glass {
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.12);
  border-radius: 18px;
  padding: 1.6rem;
  box-shadow: 0 22px 60px rgba(0,0,0,0.38);
  color: #e2e8f0;
}

.card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
}
.status {
  padding: 0.4rem 0.75rem;
  border-radius: 999px;
  background: rgba(16, 185, 129, 0.14);
  border: 1px solid rgba(16, 185, 129, 0.3);
  color: #a7f3d0;
  font-weight: 700;
  font-size: 0.9rem;
}
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem 1.25rem;
}
.label {
  font-size: 0.95rem;
  color: #7dd3fc;
  font-weight: 600;
  min-width: auto;
}
.value {
  font-size: 1rem;
  font-weight: 600;
  color: #e2e8f0;
}

@media (max-width: 992px) {
  .hero-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 576px) {
  .page-hero {
    padding: 90px 0 70px;
  }
  .hero-title {
    font-size: 2rem;
  }
  .section {
    padding: 3.5rem 0;
  }
}
</style>