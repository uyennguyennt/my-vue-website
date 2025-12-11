<template>
  <article class="blog-card">
    <div class="blog-image" v-if="post.image">
      <img
        :src="post.image"
        :alt="post.title"
        referrerpolicy="no-referrer"
        loading="lazy"
        @error="onImageError"
      />
      <div class="blog-date" v-if="post.day && post.month">
        <span class="day">{{ post.day }}</span>
        <span class="month">{{ post.month }}</span>
      </div>
    </div>
    <div class="blog-content">
      <div class="blog-meta">
        <span class="blog-category">{{ post.category }}</span>
        <span>{{ post.readTime }} phút đọc</span>
      </div>
      <h3 class="blog-title">
        <router-link :to="`/bai-viet/${post.slug}`">
          {{ post.title }}
        </router-link>
      </h3>
      <p class="blog-excerpt">{{ post.excerpt }}</p>
      <router-link
        class="read-more"
        :to="`/bai-viet/${post.slug}`"
      >
        Đọc tiếp
      </router-link>
    </div>
  </article>
</template>

<script setup>
const FALLBACK_IMAGES = {
  vue: new URL('@/assets/posts/vue3.jpg', import.meta.url).href,
  node: new URL('@/assets/posts/node-express.jpg', import.meta.url).href,
  responsive: new URL('@/assets/posts/responsive.jpg', import.meta.url).href,
}

const placeholder =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="440" viewBox="0 0 800 440"><defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#0d6efd"/><stop offset="50%" stop-color="#6f42c1"/><stop offset="100%" stop-color="#0b1021"/></linearGradient></defs><rect width="800" height="440" fill="url(#g)"/><text x="50%" y="55%" dominant-baseline="middle" text-anchor="middle" fill="#e2e8f0" font-family="Arial" font-size="28">Ảnh đang được tải...</text></svg>'
  )

const pickFallbackImage = (post) => {
  const title = (post.title || '').toLowerCase()
  const category = (post.category || '').toLowerCase()
  
  if (title.includes('vue') || title.includes('composition')) return FALLBACK_IMAGES.vue
  if (title.includes('node') || title.includes('express') || title.includes('api')) return FALLBACK_IMAGES.node
  if (title.includes('responsive') || title.includes('grid') || title.includes('flex')) return FALLBACK_IMAGES.responsive
  
  if (category.includes('vue')) return FALLBACK_IMAGES.vue
  if (category.includes('node') || category.includes('express') || category.includes('api')) return FALLBACK_IMAGES.node
  if (category.includes('responsive')) return FALLBACK_IMAGES.responsive
  
  return FALLBACK_IMAGES.vue
}

const onImageError = (e) => {
  if (e?.target) {
    e.target.onerror = null
    // Tentar com imagem local primeiro
    const fallback = pickFallbackImage(post)
    e.target.src = fallback
  }
}

defineProps({
  post: {
    type: Object,
    required: true,
  },
})
</script>

<style scoped>
.blog-card {
  background: rgba(15, 23, 42, 0.6);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(125, 211, 252, 0.1);
  transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  flex-direction: column;
  height: 100%;
}
.blog-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.4);
  border-color: rgba(125, 211, 252, 0.25);
  background: rgba(15, 23, 42, 0.8);
}
.blog-image {
  position: relative;
  overflow: hidden;
  height: 240px;
  flex-shrink: 0;
}
.blog-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}
.blog-card:hover .blog-image img {
  transform: scale(1.08);
}
.blog-date {
  position: absolute;
  top: 18px;
  left: 18px;
  background: rgba(11, 17, 33, 0.95);
  color: #7dd3fc;
  padding: 0.7rem 1.1rem;
  border-radius: 12px;
  text-align: center;
  line-height: 1.2;
  z-index: 2;
  border: 1px solid rgba(125, 211, 252, 0.4);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.4);
}
.blog-date .day {
  display: block;
  font-size: 1.35rem;
  font-weight: 700;
  letter-spacing: -0.5px;
}
.blog-date .month {
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: rgba(125, 211, 252, 0.8);
}
.blog-content {
  padding: 2rem;
  flex: 1;
  display: flex;
  flex-direction: column;
}
.blog-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  font-size: 0.875rem;
  color: #94a3b8;
}
.blog-category {
  color: #7dd3fc;
  font-weight: 600;
  padding: 0.35rem 0.75rem;
  background: rgba(125, 211, 252, 0.08);
  border-radius: 6px;
  border: 1px solid rgba(125, 211, 252, 0.15);
}
.blog-title {
  font-size: 1.35rem;
  margin-bottom: 0.85rem;
  line-height: 1.5;
  font-weight: 700;
}
.blog-title a {
  color: #eef2ff;
  text-decoration: none;
  transition: color 0.3s ease;
}
.blog-title a:hover {
  color: #7dd3fc;
}
.blog-excerpt {
  color: #cbd5e1;
  margin-bottom: auto;
  line-height: 1.65;
  font-size: 0.95rem;
}
.read-more {
  color: #7dd3fc;
  font-weight: 600;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  margin-top: 1.5rem;
  padding: 0.6rem 0;
}
.read-more::after {
  content: '→';
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
.read-more:hover {
  color: #cfe9ff;
}
.read-more:hover::after {
  transform: translateX(6px);
}

@media (max-width: 768px) {
  .blog-image {
    height: 200px;
  }

  .blog-title {
    font-size: 1.1rem;
  }

  .blog-content {
    padding: 1.5rem;
  }
}
</style>

