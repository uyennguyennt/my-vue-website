<template>
  <div class="projects-grid">
    <div v-for="project in projects" :key="project.id" class="project-card">
      <div class="project-image" v-if="project.image">
        <img :src="project.image" :alt="project.name" />
      </div>
      <div class="project-content">
        <h3 class="project-title">{{ project.name }}</h3>
        <p class="project-description">{{ project.description }}</p>
        <ul class="project-meta">
          <li>
            <strong>Công nghệ:</strong>
            <span>{{ project.technologies?.join(', ') }}</span>
          </li>
          <li>
            <strong>Số người tham gia:</strong>
            <span>{{ project.teamSize }}</span>
          </li>
          <li>
            <strong>Thời gian:</strong>
            <span>{{ project.start }} - {{ project.end }}</span>
          </li>
        </ul>
        <div class="project-links" v-if="project.links">
          <a
            v-if="project.links.demo"
            :href="project.links.demo"
            class="project-link"
            target="_blank"
            rel="noopener"
          >
            <i class="fas fa-external-link-alt"></i>
            Xem demo
          </a>
          <a
            v-if="project.links.source"
            :href="project.links.source"
            class="project-link"
            target="_blank"
            rel="noopener"
          >
            <i class="fab fa-github"></i>
            Source code
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  projects: {
    type: Array,
    default: () => [],
  },
})
</script>

<style scoped>
.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 1.5rem;
}
.project-card {
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.12);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
  display: flex;
  flex-direction: column;
  transition: all 0.3s ease;
}
.project-card:hover {
  background: rgba(255,255,255,0.09);
  box-shadow: 0 18px 40px rgba(0,0,0,0.35);
}
.project-image {
  height: 200px;
  overflow: hidden;
}
.project-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}
.project-card:hover .project-image img {
  transform: scale(1.05);
}
.project-content {
  padding: 1.5rem;
}
.project-title {
  font-size: 1.25rem;
  color: #eef2ff;
  margin-bottom: 0.75rem;
  font-weight: 700;
}
.project-description {
  color: #cbd5e1;
  margin-bottom: 1rem;
  line-height: 1.6;
}
.project-meta {
  list-style: none;
  padding: 0;
  margin: 0 0 1rem;
  font-size: 0.9rem;
  color: #cbd5e1;
}
.project-meta li {
  margin-bottom: 0.35rem;
}
.project-meta strong {
  font-weight: 600;
  color: #7dd3fc;
}
.project-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}
.project-link {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.9rem;
  color: #7dd3fc;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s ease;
}
.project-link:hover {
  color: #cfe9ff;
}
@media (max-width: 576px) {
  .projects-grid {
    grid-template-columns: 1fr;
  }
}
</style>

