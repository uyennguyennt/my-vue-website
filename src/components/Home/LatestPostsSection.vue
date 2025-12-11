<template>
  <section id="blog" class="section">
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">Bài Viết Mới Nhất</h2>
        <router-link to="/bai-viet" class="btn btn-outline">Xem tất cả</router-link>
      </div>

      <div v-if="loading" class="state">Đang tải...</div>
      <div v-else-if="latestPosts.length === 0" class="state">Hiện chưa có bài viết.</div>
      <div v-else class="blog-grid">
        <PostCard v-for="post in latestPosts" :key="post.slug" :post="post" />
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { postsAPI } from '@/services/api'
import PostCard from '@/components/Posts/PostCard.vue'

const FALLBACKS = {
  vue: new URL('@/assets/posts/vue3.jpg', import.meta.url).href,
  node: new URL('@/assets/posts/node-express.jpg', import.meta.url).href,
  responsive: new URL('@/assets/posts/responsive.jpg', import.meta.url).href,
}

const pickImage = (post) => {
  const title = (post.title || '').toLowerCase()
  const category = (post.category || '').toLowerCase()
  if (title.includes('vue') || title.includes('composition')) return FALLBACKS.vue
  if (title.includes('node') || title.includes('express') || title.includes('api')) return FALLBACKS.node
  if (title.includes('responsive') || title.includes('grid') || title.includes('flex')) return FALLBACKS.responsive
  if (category.includes('vue')) return FALLBACKS.vue
  if (category.includes('node') || category.includes('express') || category.includes('api')) return FALLBACKS.node
  if (category.includes('responsive')) return FALLBACKS.responsive
  return FALLBACKS.vue
}

const latestPosts = ref([])
const loading = ref(true)

const fetchPosts = async () => {
  try {
    loading.value = true
    const response = await postsAPI.getAll()
    latestPosts.value = (response.data || []).slice(0, 3).map(post => {
      // Sempre usar fallback local em vez de URL remota
      const fallbackImage = pickImage(post)
      return {
        ...post,
        slug: post.slug,
        image: fallbackImage,
        date: post.date ? new Date(post.date) : new Date(),
        day: post.day || new Date(post.date || new Date()).getDate(),
        month: post.month || new Date(post.date || new Date()).toLocaleString('vi-VN', { month: 'short' }),
      }
    })
  } catch (error) {
    console.error('Error fetching latest posts:', error)
    latestPosts.value = []
  } finally {
    loading.value = false
  }
}

onMounted(fetchPosts)
</script>

<style scoped>
.section {
  padding: 5rem 0;
  background: #0b1021;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 3.5rem;
  flex-wrap: wrap;
  gap: 1.5rem;
}

.section-title {
  font-size: 2.5rem;
  color: #eef2ff;
  font-weight: 800;
  letter-spacing: -0.5px;
}

.btn.btn-outline {
  padding: 0.85rem 1.8rem;
  border-radius: 10px;
  border: 1px solid rgba(125, 211, 252, 0.3);
  color: #7dd3fc;
  background: rgba(125, 211, 252, 0.08);
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
}

.btn.btn-outline:hover {
  background: rgba(125, 211, 252, 0.15);
  border-color: rgba(125, 211, 252, 0.5);
  color: #cfe9ff;
}

.blog-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 2.5rem;
}

.state {
  color: #cbd5e1;
  text-align: center;
  padding: 3rem;
  font-size: 1.1rem;
}

@media (max-width: 768px) {
  .section {
    padding: 4rem 0;
  }

  .section-title {
    font-size: 2rem;
  }

  .blog-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}
</style>

