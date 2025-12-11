<template>
  <section class="section">
    <div class="container about-layout">

      <!-- Thông tin cá nhân -->
      <div class="about-card">
        <h2 class="section-title">Thông tin cá nhân</h2>
        <ul class="about-list">
          <li v-for="(item, i) in info" :key="i">
            <span class="label">{{ item.label }}</span>
            <span class="value">{{ item.value }}</span>
          </li>
        </ul>
      </div>

      <!-- Giới thiệu -->
      <div class="about-card">
        <h2 class="section-title">Giới thiệu</h2>
        <p v-for="(text, i) in intro" :key="i" class="about-text">
          {{ text }}
        </p>
      </div>

    </div>
  </section>
</template>

<script setup>
defineProps({
  info: Array,
  intro: Array
});
</script>

<style scoped>
.section {
  padding: 4rem 0;
}
.about-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
  gap: 2rem;
}
.about-card {
  background: #fff;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.06);
  border: 1px solid #eee;
  transition: 0.3s ease;
}
.about-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 18px 40px rgba(15, 23, 42, 0.1);
}
.section-title {
  font-size: 1.75rem;
  margin-bottom: 1.5rem;
  color: var(--secondary-color);
}
.about-list {
  list-style: none;
  padding: 0;
  margin: 0;
}
.about-list li {
  display: flex;
  margin-bottom: 0.75rem;
}
.label {
  min-width: 150px;
  font-weight: 600;
  color: var(--secondary-color);
}
.value {
  color: #555;
}
.about-text {
  color: #555;
  line-height: 1.7;
  margin-bottom: 1rem;
}
</style>
