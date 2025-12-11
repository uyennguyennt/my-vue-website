<template>
  <div class="posts-page">
    <PostsHero :total-posts="posts.length" :categories="categories" />
    <PostsList :posts="posts" :loading="loading" :error="error" />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { postsAPI } from '@/services/api'
import PostsHero from '@/components/Posts/PostsHero.vue'
import PostsList from '@/components/Posts/PostsList.vue'

const FALLBACKS = {
  vue: new URL('../assets/posts/vue3.jpg', import.meta.url).href,
  node: new URL('../assets/posts/node-express.jpg', import.meta.url).href,
  responsive: new URL('../assets/posts/responsive.jpg', import.meta.url).href,
}

const posts = ref([])
const loading = ref(true)
const error = ref(null)
const categories = ref([])

const pickImage = (post) => {
  const title = (post.title || '').toLowerCase()
  const category = (post.category || '').toLowerCase()

  if (title.includes('vue') || title.includes('composition')) return FALLBACKS.vue
  if (title.includes('node') || title.includes('express') || title.includes('api')) return FALLBACKS.node
  if (title.includes('responsive') || title.includes('grid') || title.includes('flex')) return FALLBACKS.responsive

  if (category.includes('vue')) return FALLBACKS.vue
  if (category.includes('node') || category.includes('express') || category.includes('api')) return FALLBACKS.node
  if (category.includes('responsive')) return FALLBACKS.responsive

  // Mặc định dùng ảnh local thay vì link từ backend để tránh lỗi hotlink
  return FALLBACKS.vue
}

onMounted(async () => {
  try {
    loading.value = true
    const response = await postsAPI.getAll()
    const data = response.data || []
    posts.value = data.map(p => ({
      ...p,
      // Sempre usar fallback local
      image: pickImage(p),
      day: p.day || new Date(p.date).getDate(),
      month: p.month || new Date(p.date).toLocaleString('vi-VN', { month: 'short' }),
    }))
    categories.value = [...new Set(posts.value.map(p => p.category))].slice(0, 5)
  } catch (err) {
    error.value = err.message || 'Không thể tải danh sách bài viết'
    console.error('Error fetching posts:', err)
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.posts-page {
  background: #0b1021;
  color: #e2e8f0;
}
</style>
