<template>
  <section class="section gallery-section">
    <div class="container">

      <div class="gallery-grid">
        <div 
          class="gallery-item"
          v-for="(img, index) in images"
          :key="index"
        >
          <img :src="img" alt="Ảnh cá nhân" />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const props = defineProps({
  images: {
    type: Array,
    required: true
  }
})
</script>

<style scoped>
.gallery-section {
  padding-top: 2rem;
}

.section-title {
  font-size: 1.75rem;
  margin-bottom: 1.25rem;
  color: #e2e8f0;
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 1.2rem;
}

.gallery-item {
  position: relative;
  overflow: hidden;
  border-radius: 14px;
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.1);
  transition: transform 0.3s ease, opacity 0.3s ease;
}

.gallery-item img {
  width: 100%;
  height: 220px;
  object-fit: cover;
  transition: transform 0.35s ease;
}

.gallery-item:hover img {
  transform: scale(1.1);
}
</style>
