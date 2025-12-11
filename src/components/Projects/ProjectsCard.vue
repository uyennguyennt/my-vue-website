<template>
  <div class="project-card">
    <div v-if="project.image" class="project-image-wrapper">
      <img :src="project.image" :alt="project.name" />
    </div>

    <h3 class="project-title">{{ project.name }}</h3>
    <p class="project-desc">{{ project.description }}</p>

    <ul class="project-meta">
      <li>
        <span class="label">Công nghệ:</span>
        {{ project.technologies ? project.technologies.join(', ') : project.tech }}
      </li>
      <li v-if="project.teamSize"><span class="label">Số người tham gia:</span> {{ project.teamSize }} người</li>
      <li v-if="project.start"><span class="label">Thời gian bắt đầu:</span> {{ project.start }}</li>
      <li v-if="project.end"><span class="label">Thời gian kết thúc:</span> {{ project.end }}</li>
      <li v-if="project.role"><span class="label">Vai trò:</span> {{ project.role }}</li>
    </ul>

    <div v-if="project.demoUrl || project.links?.demo || project.links?.source" class="project-actions">
      <a
        v-if="project.demoUrl || project.links?.demo"
        :href="project.demoUrl || project.links?.demo"
        class="btn btn-outline"
        target="_blank"
        rel="noopener"
      >
        Xem demo
      </a>
      <a
        v-if="project.links?.source"
        :href="project.links?.source"
        class="btn btn-outline"
        target="_blank"
        rel="noopener"
      >
        Source
      </a>
    </div>
  </div>
</template>

<script setup>
defineProps({
  project: {
    type: Object,
    required: true
  }
});
</script>

<style scoped>
.project-card {
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 10px 35px rgba(0,0,0,0.2);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  backdrop-filter: blur(10px);
  display: flex;
  flex-direction: column;
}

.project-card:hover {
  transform: translateY(-8px);
  background: rgba(255,255,255,0.08);
  border-color: rgba(125, 211, 252, 0.3);
  box-shadow: 0 20px 50px rgba(13, 110, 253, 0.15);
}

.project-title {
  font-size: 1.4rem;
  margin-bottom: 0.75rem;
  color: #eef2ff;
  font-weight: 700;
}

.project-desc {
  color: #cbd5e1;
  margin-bottom: 1.5rem;
  line-height: 1.7;
  font-size: 0.95rem;
  flex-grow: 1;
}

.project-meta {
  list-style: none;
  padding: 0;
  margin: 0 0 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  font-size: 0.9rem;
}

.project-meta li {
  color: #cbd5e1;
  line-height: 1.6;
}

.label {
  font-weight: 700;
  color: #7dd3fc;
  display: inline-block;
  min-width: 100px;
}

.project-actions {
  margin-top: auto;
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.btn {
  flex: 1;
  min-width: 120px;
  padding: 0.7rem 1.2rem;
  border-radius: 10px;
  font-weight: 600;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: all 0.2s ease;
  border: 1px solid rgba(125, 211, 252, 0.3);
  color: #7dd3fc;
  background: rgba(125, 211, 252, 0.08);
  font-size: 0.9rem;
}

.btn:hover {
  background: rgba(125, 211, 252, 0.15);
  border-color: rgba(125, 211, 252, 0.5);
  color: #cfe9ff;
}

.btn-outline {
  padding: 0.7rem 1.2rem;
  border-radius: 10px;
  border: 1px solid rgba(125, 211, 252, 0.3);
  color: #7dd3fc;
  background: rgba(125, 211, 252, 0.08);
  font-weight: 600;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: all 0.2s ease;
  font-size: 0.9rem;
}

.btn-outline:hover {
  background: rgba(125, 211, 252, 0.15);
  border-color: rgba(125, 211, 252, 0.5);
  color: #cfe9ff;
}

.project-image-wrapper {
  height: 200px;
  overflow: hidden;
  border-radius: 12px;
  margin-bottom: 1.5rem;
  background: rgba(255,255,255,0.05);
}

.project-image-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

.project-card:hover .project-image-wrapper img {
  transform: scale(1.08);
}

@media (max-width: 576px) {
  .project-card {
    padding: 1.5rem;
  }
  
  .project-title {
    font-size: 1.2rem;
  }
  
  .project-image-wrapper {
    height: 160px;
    margin-bottom: 1rem;
  }
}
</style>
