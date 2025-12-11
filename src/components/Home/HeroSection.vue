<template>
  <section class="hero">
    <div class="hero-bg neon-grid">
      <div class="orb orb-1"></div>
      <div class="orb orb-2"></div>
      <div class="orb orb-3"></div>
    </div>
    <div class="container hero-grid">
      <div class="hero-content">
        <div class="pill glassy">
          <span class="dot"></span>
          Full-Stack Web Developer
        </div>
        <h1 class="hero-title neon">
          Xin chào, tôi là <span class="highlight">Nguyễn Thị Tố Uyên</span>
        </h1>
        <p class="hero-subtitle">
          Thiết kế và phát triển ứng dụng web tối giản, hiện đại, hiệu năng cao.
        </p>
        <div class="hero-buttons">
          <router-link to="/gioi-thieu" class="btn btn-primary">Xem hồ sơ</router-link>
          <router-link to="/contact" class="btn btn-ghost">Liên hệ</router-link>
        </div>
      </div>

      <div class="hero-profile glassy">
        <div class="profile-img">
          <img src="@/assets/images/cn.jpg" alt="Profile" />
          <div class="ring ring-1"></div>
          <div class="ring ring-2"></div>
        </div>
        <div class="profile-body">
          <div class="chip-row">
            <span class="chip">Vue 3</span>
            <span class="chip">Node.js</span>
            <span class="chip">MongoDB</span>
          </div>
          <div class="progress-row">
            <label>Frontend</label>
            <div class="bar"><span style="width:90%"></span></div>
            <label>Backend</label>
            <div class="bar"><span style="width:80%"></span></div>
            <label>UI/UX</label>
            <div class="bar"><span style="width:75%"></span></div>
          </div>
          <div class="profile-actions">
            <a href="#contact" class="btn btn-primary btn-sm">Hợp tác</a>
            <a href="#about" class="btn btn-outline btn-sm">Chi tiết</a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: 100vh;
  padding: 140px 0 120px;
  overflow: hidden;
  display: flex;
  align-items: center;
}

.hero-bg {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 20% 20%, rgba(13, 110, 253, 0.18), transparent 35%),
              radial-gradient(circle at 80% 0%, rgba(144, 85, 255, 0.25), transparent 35%),
              radial-gradient(circle at 50% 80%, rgba(46, 204, 113, 0.18), transparent 40%),
              linear-gradient(135deg, #0b1021 0%, #0f162f 50%, #0b1021 100%);
  z-index: 1;
}

.hero-bg.neon-grid::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px);
  background-size: 42px 42px;
  mask-image: radial-gradient(circle at center, rgba(0,0,0,0.8) 0%, transparent 65%);
}

.orb {
  position: absolute;
  filter: blur(60px);
  opacity: 0.7;
}
.orb-1 { width: 280px; height: 280px; background: #0d6efd; top: -60px; right: 10%; }
.orb-2 { width: 320px; height: 320px; background: #8e44ad; bottom: -120px; left: 12%; }
.orb-3 { width: 220px; height: 220px; background: #2ecc71; top: 40%; left: 50%; opacity: 0.45; }

.hero-grid {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2.5rem;
  align-items: center;
}

.hero-content {
  max-width: 600px;
}

.pill {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: rgba(13, 110, 253, 0.12);
  color: #dbe8ff;
  border-radius: 999px;
  font-weight: 600;
  margin-bottom: 1rem;
  font-size: 0.95rem;
  border: 1px solid rgba(13, 110, 253, 0.35);
}

.pill .dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #00ffb2;
  box-shadow: 0 0 12px #00ffb2;
}

.hero-title {
  font-size: clamp(2.6rem, 4vw, 3.8rem);
  font-weight: 800;
  line-height: 1.15;
  margin-bottom: 1.1rem;
  color: #eef2ff;
}

.highlight {
  display: inline-block;
  position: relative;
  color: #7dd3fc;
}

.highlight::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: 6px;
  width: 100%;
  height: 12px;
  background: rgba(125, 211, 252, 0.2);
  z-index: -1;
  border-radius: 6px;
}

.hero-subtitle {
  font-size: 1.1rem;
  color: #cbd5e1;
  line-height: 1.7;
  margin-bottom: 1.5rem;
}

.hero-buttons {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 1.5rem;
}

.hero-profile {
  position: relative;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 20px;
  padding: 1.75rem;
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.35);
  border: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(14px);
  overflow: hidden;
}

.hero-profile::before {
  content: '';
  position: absolute;
  inset: -30%;
  background: radial-gradient(circle at 30% 30%, rgba(125, 211, 252, 0.2), transparent 40%),
              radial-gradient(circle at 70% 70%, rgba(168, 85, 247, 0.2), transparent 40%);
  filter: blur(60px);
  z-index: 1;
}

.profile-img {
  position: relative;
  z-index: 2;
  width: 180px;
  height: 180px;
  margin: 0 auto;
  border-radius: 50%;
  overflow: hidden;
  border: 6px solid rgba(255,255,255,0.3);
  box-shadow: 0 18px 45px rgba(0,0,0,0.35);
}

.profile-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.ring {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 2px solid rgba(125, 211, 252, 0.35);
  animation: spin 18s linear infinite;
}
.ring-2 {
  border-color: rgba(168, 85, 247, 0.35);
  animation-duration: 22s;
  animation-direction: reverse;
}

.profile-body {
  position: relative;
  z-index: 2;
  color: #e2e8f0;
  text-align: center;
  margin-top: 1.2rem;
}

.chip-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  justify-content: center;
  margin: 1rem 0;
}
.chip {
  padding: 0.35rem 0.75rem;
  border-radius: 999px;
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.12);
  font-weight: 600;
  font-size: 0.9rem;
  color: #cbd5e1;
}

.progress-row {
  text-align: left;
  margin: 1rem 0;
}
.progress-row label {
  display: block;
  color: #cbd5e1;
  font-size: 0.9rem;
  margin-top: 0.5rem;
}
.bar {
  position: relative;
  height: 8px;
  background: rgba(255,255,255,0.08);
  border-radius: 999px;
  overflow: hidden;
  margin-bottom: 0.5rem;
}
.bar span {
  display: block;
  height: 100%;
  background: linear-gradient(90deg, #7dd3fc, #a855f7);
  border-radius: 999px;
  box-shadow: 0 0 10px rgba(125, 211, 252, 0.6);
}

.profile-actions {
  display: flex;
  gap: 0.75rem;
  justify-content: center;
  margin-top: 1rem;
}

.btn-ghost {
  padding: 0.8rem 2rem;
  border-radius: 999px;
  border: 1px solid rgba(255,255,255,0.3);
  color: #e2e8f0;
  background: transparent;
  transition: all 0.25s ease;
}
.btn-ghost:hover {
  background: rgba(255,255,255,0.08);
  color: #7dd3fc;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@media (max-width: 992px) {
  .hero {
    padding: 120px 0 80px;
  }
  .hero-content {
    text-align: center;
  }
  .hero-buttons {
    justify-content: center;
  }
}
</style>

