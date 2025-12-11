<template>
  <section class="page-hero">
    <div class="container hero-grid">
      <div class="hero-copy">
        <p class="pill">Portfolio · Skills</p>
        <h1 class="hero-title">{{ title }}</h1>
        <p class="hero-subtitle">{{ subtitle }}</p>
        <div class="hero-tags">
          <span class="chip" v-for="tag in tags" :key="tag">{{ tag }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    default: 'Kỹ Năng & Chuyên Môn',
  },
  subtitle: {
    type: String,
    default: 'Full-stack developer với kỹ năng mạnh về Frontend, Backend, UI/UX Design và các công cụ phát triển hiện đại.',
  },
})

const tags = ['Vue 3', 'Node.js', 'Express', 'MongoDB']
</script>

<style scoped>
.page-hero {
  position: relative;
  overflow: hidden;
  padding: 120px 0 90px;
  background: radial-gradient(circle at 20% 20%, rgba(13, 110, 253, 0.16), transparent 40%),
              radial-gradient(circle at 80% 0%, rgba(125, 211, 252, 0.16), transparent 35%),
              radial-gradient(circle at 60% 80%, rgba(168, 85, 247, 0.18), transparent 38%),
              linear-gradient(135deg, #0c1224 0%, #0f172a 60%, #0b1021 100%);
  color: #e2e8f0;
  margin-top: 70px;
}
.hero-grid {
  display: grid;
  grid-template-columns: 1fr;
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
}
</style>

