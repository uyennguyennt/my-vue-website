<template>
  <div class="tools-container">
    <div v-for="(tool, index) in tools" :key="'tool-' + index" class="tool-item">
      <div class="tool-logo" :style="{ backgroundColor: tool.bgColor }">
        <i v-if="tool.icon" :class="tool.icon"></i>
        <img v-else :src="tool.image" :alt="tool.name" />
      </div>
      <span class="tool-name">{{ tool.name }}</span>
    </div>
  </div>
</template>

<script setup>
defineProps({
  tools: {
    type: Array,
    default: () => [],
  },
})
</script>

<style scoped>
.tools-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 2rem;
  margin-top: 0;
}
.tool-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 2rem 1.25rem;
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 16px;
  box-shadow: 0 10px 35px rgba(0,0,0,0.2);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  backdrop-filter: blur(10px);
}
.tool-item:hover {
  transform: translateY(-8px);
  background: rgba(255,255,255,0.08);
  border-color: rgba(125, 211, 252, 0.3);
  box-shadow: 0 20px 50px rgba(13, 110, 253, 0.15);
}
.tool-logo {
  width: 70px;
  height: 70px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
  color: #fff;
  font-size: 2rem;
  position: relative;
  overflow: hidden;
}
.tool-logo::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 30% 30%, rgba(255,255,255,0.2), transparent 60%);
  pointer-events: none;
}
.tool-logo img {
  width: 40px;
  height: 40px;
  object-fit: contain;
  position: relative;
  z-index: 1;
}
.tool-name {
  font-weight: 600;
  color: #eef2ff;
  font-size: 0.95rem;
  position: relative;
  z-index: 1;
}
@media (max-width: 992px) {
  .tools-container {
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  }
}
@media (max-width: 768px) {
  .tools-container {
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;
  }
  .tool-item {
    padding: 1.5rem 1rem;
  }
  .tool-logo {
    width: 60px;
    height: 60px;
    font-size: 1.5rem;
    margin-bottom: 0.75rem;
  }
  .tool-logo img {
    width: 32px;
    height: 32px;
  }
  .tool-name {
    font-size: 0.85rem;
  }
}
</style>

