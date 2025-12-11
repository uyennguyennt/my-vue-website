<template>
  <div class="section">
    <!-- Loading state -->
    <div class="container" v-if="loading">
      <p>Đang tải bài viết...</p>
    </div>

    <!-- Error state -->
    <div class="container" v-else-if="error">
      <p>{{ error }}</p>
      <p class="error-note">Vui lòng đảm bảo backend server đang chạy.</p>
    </div>

    <!-- Trường hợp bài viết tồn tại -->
    <div class="container" v-else-if="post">
      <PostDetailContent :post="post" />
    </div>

    <!-- Trường hợp slug không hợp lệ -->
    <div class="container" v-else>
      <p>Không tìm thấy bài viết.</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { postsAPI } from '@/services/api'
import PostDetailContent from '@/components/PostDetail/PostDetailContent.vue'

const route = useRoute()
const post = ref(null)
const loading = ref(true)
const error = ref(null)

onMounted(async () => {
  try {
    loading.value = true
    const slug = route.params.slug
    if (typeof slug !== 'string') {
      error.value = 'Slug không hợp lệ'
      return
    }
    
    const response = await postsAPI.getBySlug(slug)
    post.value = response.data
  } catch (err) {
    error.value = err.message || 'Không thể tải bài viết'
    console.error('Error fetching post:', err)
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
</style>
