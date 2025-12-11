<template>
  <div class="section">
    <div class="container personal-projects">
      <h2 class="section-title">{{ title }}</h2>

      <p class="intro-text">
        {{ intro }}
      </p>

      <div class="projects-grid">
        <ProjectCard
          v-for="project in projects"
          :key="project.id"
          :project="project"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import ProjectCard from './ProjectsCard.vue'

defineProps({
  projects: {
    type: Array,
    default: () => []
  },
  title: {
    type: String,
    default: 'Dự án trường học'
  },
  intro: {
    type: String,
    default: 'Đây là nơi tổng hợp một số dự án cá nhân tiêu biểu mà tôi đã thực hiện để rèn luyện kỹ năng lập trình và xây dựng sản phẩm thực tế.'
  }
})
</script>

<style scoped>
.section {
  padding: 5rem 0;
  background: #0b1021;
  color: #e2e8f0;
}

.personal-projects {
  max-width: 1000px;
}

.intro-text {
  text-align: center;
  max-width: 720px;
  margin: 0 auto 3.5rem;
  color: #cbd5e1;
  line-height: 1.8;
  font-size: 1.05rem;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2.5rem;
}

.section-title {
  text-align: center;
  margin-bottom: 1.5rem;
  font-size: 2rem;
  font-weight: 800;
  color: #eef2ff;
  letter-spacing: -0.5px;
}

@media (max-width: 768px) {
  .section {
    padding: 4rem 0;
  }
  
  .section-title {
    font-size: 1.75rem;
    margin-bottom: 1.25rem;
  }
  
  .intro-text {
    margin-bottom: 3rem;
    font-size: 1rem;
  }
}

@media (max-width: 576px) {
  .section {
    padding: 3.5rem 0;
  }
  
  .personal-projects {
    padding: 0 0.5rem;
  }
  
  .section-title {
    font-size: 1.5rem;
  }
  
  .projects-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}
</style>
