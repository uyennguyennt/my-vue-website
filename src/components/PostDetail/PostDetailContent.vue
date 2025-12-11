<template>
  <div class="post-detail">
    <header class="post-header">
      <p class="post-meta">
        <span class="post-category">{{ post.category }}</span>
        <span>•</span>
        <span>{{ post.date }}</span>
        <span>•</span>
        <span>{{ post.readTime }} phút đọc</span>
      </p>
      <h1 class="post-title">{{ post.title }}</h1>
    </header>

    <div class="post-image" v-if="post.image">
      <img :src="post.image" :alt="post.title" />
    </div>

    <article class="post-content">
      <p
        v-for="(paragraph, index) in post.content"
        :key="index"
        class="post-paragraph"
      >
        {{ paragraph }}
      </p>
    </article>
  </div>
</template>

<script setup>
defineProps({
  post: {
    type: Object,
    required: true,
  },
})
</script>

<style scoped>
.post-detail {
  max-width: 800px;
  margin: 0 auto;
}

.post-header {
  margin-bottom: 1.5rem;
}

.post-meta {
  font-size: 0.9rem;
  color: #888;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  align-items: center;
}

.post-category {
  color: var(--primary-color);
  font-weight: 500;
}

.post-title {
  font-size: 2.2rem;
  margin-top: 0.75rem;
  color: var(--secondary-color);
}

.post-image {
  margin: 2rem 0;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
}

.post-image img {
  width: 100%;
  height: auto;
  display: block;
}

.post-content {
  line-height: 1.8;
  color: #444;
  font-size: 1rem;
}

.post-paragraph + .post-paragraph {
  margin-top: 1rem;
}

@media (max-width: 576px) {
  .post-title {
    font-size: 1.8rem;
  }
}
</style>

