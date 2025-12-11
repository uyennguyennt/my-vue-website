<template>
  <section class="section">
    <div class="container">
      <div v-if="loading" class="loading">
        <p>Đang tải bài viết...</p>
      </div>

      <div v-else-if="error" class="error">
        <p>{{ error }}</p>
        <p class="error-note">Vui lòng đảm bảo backend server đang chạy.</p>
      </div>

      <div v-else-if="posts.length === 0">
        <p>Hiện chưa có bài viết nào.</p>
      </div>

      <div class="blog-grid" v-else>
        <PostCard v-for="post in posts" :key="post.slug" :post="post" />
      </div>
    </div>
  </section>
</template>

<script setup>
import PostCard from './PostCard.vue'

defineProps({
  posts: {
    type: Array,
    default: () => [],
  },
  loading: {
    type: Boolean,
    default: false,
  },
  error: {
    type: String,
    default: '',
  },
})
</script>

<style scoped>
.section {
  padding: 60px 0 80px;
}
.blog-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 2rem;
}
.loading, .error {
  color: #e2e8f0;
  text-align: center;
}
.error-note {
  color: #cbd5e1;
}
@media (max-width: 576px) {
  .section {
    padding: 40px 0 60px;
  }
}
</style>

