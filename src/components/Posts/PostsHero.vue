<template>
  <section class="hero">
    <div class="hero-bg">
      <div class="orb orb-1"></div>
      <div class="orb orb-2"></div>
    </div>
    <div class="container hero-grid">
      <div>
        <div class="pill">Tech Blog & Insights</div>
        <h1 class="title">
          Bài viết mới nhất về lập trình & công nghệ
        </h1>
        <p class="subtitle">
          Các chủ đề về frontend, backend, kiến trúc, tối ưu hiệu năng và kinh nghiệm thực tế.
        </p>
        <div class="meta-row">
          <span class="badge">Tổng: {{ totalPosts }} bài</span>
          <span class="badge outline" v-if="categories.length">
            Chủ đề: {{ categories.join(' · ') }}
          </span>
        </div>
      </div>
      <div class="hero-card">
        <h3>Điểm nhấn</h3>
        <ul>
          <li>Vue 3 & Composition API</li>
          <li>Node.js RESTful API</li>
          <li>Responsive & UI/UX</li>
        </ul>
        <router-link to="/contact" class="btn btn-primary btn-sm mt-2">
          Hợp tác viết bài
        </router-link>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  totalPosts: {
    type: Number,
    default: 0,
  },
  categories: {
    type: Array,
    default: () => [],
  },
})
</script>

<style scoped>
.hero {
  position: relative;
  overflow: hidden;
  padding: 110px 0 80px;
}
.hero-bg {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 20% 20%, rgba(13,110,253,0.15), transparent 35%),
              radial-gradient(circle at 80% 0%, rgba(125,211,252,0.18), transparent 35%),
              radial-gradient(circle at 50% 80%, rgba(168,85,247,0.18), transparent 40%),
              linear-gradient(135deg, #0c1224 0%, #0f172a 60%, #0b1021 100%);
}
.hero-bg .orb {
  position: absolute;
  filter: blur(60px);
  opacity: 0.6;
}
.orb-1 { width: 240px; height: 240px; background: #0d6efd; top: -40px; right: 12%; }
.orb-2 { width: 280px; height: 280px; background: #8e44ad; bottom: -80px; left: 10%; }
.hero-grid {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(280px, 1fr);
  gap: 2rem;
  align-items: center;
}
.pill {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: rgba(125, 211, 252, 0.14);
  border: 1px solid rgba(125, 211, 252, 0.2);
  border-radius: 999px;
  color: #cfe9ff;
  font-weight: 600;
}
.title {
  margin: 1rem 0 0.75rem;
  font-size: clamp(2.4rem, 3vw, 3.2rem);
  color: #e5edff;
  line-height: 1.2;
}
.subtitle {
  color: #cbd5e1;
  line-height: 1.7;
  max-width: 720px;
  margin-bottom: 1rem;
}
.meta-row {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
}
.badge {
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.15);
  padding: 0.4rem 0.8rem;
  border-radius: 10px;
  color: #dbeafe;
  font-weight: 600;
  font-size: 0.95rem;
}
.badge.outline {
  background: transparent;
}
.hero-card {
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 14px;
  padding: 1.5rem;
  box-shadow: 0 15px 40px rgba(0,0,0,0.35);
  backdrop-filter: blur(12px);
}
.hero-card h3 {
  color: #e2e8f0;
  margin-bottom: 0.75rem;
}
.hero-card ul {
  padding-left: 1.2rem;
  color: #cbd5e1;
  line-height: 1.6;
  margin-bottom: 1rem;
}
.btn.btn-primary {
  border-radius: 10px;
}
@media (max-width: 576px) {
  .hero-grid {
    grid-template-columns: 1fr;
  }
  .hero {
    padding: 100px 0 60px;
  }
}
</style>

