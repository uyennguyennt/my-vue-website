<template>
  <section id="skills" class="section">
    <div class="container">
      <div class="section-head">
        <h2 class="section-title">Kỹ Năng & Công Nghệ</h2>
        <p class="section-subtitle">Các công nghệ và kỹ năng mà tôi sử dụng hàng ngày</p>
      </div>
      <div class="skills-container">
        <div class="skills-category">
          <h3 class="category-title">
            <span class="icon">⚙️</span>
            Kỹ Năng Kỹ Thuật
          </h3>
          <div class="skills-list">
            <div v-for="(skill, index) in technicalSkills" :key="'tech-'+index" class="skill-item">
              <div class="skill-info">
                <span class="skill-name">{{ skill.name }}</span>
                <span class="skill-percent">{{ skill.percentage }}%</span>
              </div>
              <div class="progress">
                <div 
                  class="progress-bar" 
                  :style="{ width: skill.percentage + '%' }"
                  role="progressbar"
                  :aria-valuenow="skill.percentage"
                  aria-valuemin="0"
                  aria-valuemax="100"
                ></div>
              </div>
            </div>
          </div>
        </div>
        <div class="skills-category">
          <h3 class="category-title">
            <span class="icon">🎯</span>
            Kỹ Năng Mềm
          </h3>
          <div class="skills-list">
            <div v-for="(skill, index) in softSkills" :key="'soft-'+index" class="skill-item">
              <div class="skill-info">
                <span class="skill-name">{{ skill.name }}</span>
                <span class="skill-percent">{{ skill.percentage }}%</span>
              </div>
              <div class="progress">
                <div 
                  class="progress-bar" 
                  :style="{ width: skill.percentage + '%' }"
                  role="progressbar"
                  :aria-valuenow="skill.percentage"
                  aria-valuemin="0"
                  aria-valuemax="100"
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const technicalSkills = ref([
  { name: 'HTML/CSS', percentage: 90 },
  { name: 'JavaScript', percentage: 85 },
  { name: 'Vue.js', percentage: 80 },
  { name: 'Node.js', percentage: 75 },
  { name: 'MongoDB', percentage: 70 },
])

const softSkills = ref([
  { name: 'Làm việc nhóm', percentage: 90 },
  { name: 'Giao tiếp', percentage: 85 },
  { name: 'Giải quyết vấn đề', percentage: 88 },
  { name: 'Quản lý thời gian', percentage: 82 },
])
</script>

<style scoped>
.section {
  padding: 5rem 0;
  background: linear-gradient(135deg, #0b1021 0%, #0f172a 100%);
}

.section-head {
  text-align: center;
  margin-bottom: 3.5rem;
}

.section-title {
  font-size: 2.5rem;
  color: #eef2ff;
  margin-bottom: 1rem;
  font-weight: 800;
  letter-spacing: -0.5px;
}

.section-subtitle {
  color: #cbd5e1;
  max-width: 700px;
  margin: 0 auto;
  font-size: 1.05rem;
  line-height: 1.65;
}

.skills-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(420px, 1fr));
  gap: 2.5rem;
  margin-top: 2.5rem;
}

.skills-category {
  padding: 2.5rem;
  background: rgba(15, 23, 42, 0.5);
  border: 1px solid rgba(125, 211, 252, 0.15);
  border-radius: 16px;
  backdrop-filter: blur(10px);
  transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
}

.skills-category:hover {
  border-color: rgba(125, 211, 252, 0.25);
  background: rgba(15, 23, 42, 0.65);
  transform: translateY(-4px);
}

.category-title {
  font-size: 1.35rem;
  margin-bottom: 2rem;
  color: #eef2ff;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  letter-spacing: -0.3px;
}

.icon {
  font-size: 1.5rem;
}

.skills-list {
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

.skill-item {
  margin-bottom: 0.5rem;
}

.skill-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.75rem;
}

.skill-name {
  font-weight: 600;
  color: #eef2ff;
  font-size: 0.95rem;
}

.skill-percent {
  color: #7dd3fc;
  font-weight: 700;
  font-size: 0.9rem;
  background: rgba(125, 211, 252, 0.1);
  padding: 0.35rem 0.75rem;
  border-radius: 6px;
  border: 1px solid rgba(125, 211, 252, 0.15);
}

.progress {
  height: 10px;
  background: rgba(125, 211, 252, 0.1);
  border-radius: 6px;
  overflow: hidden;
  border: 1px solid rgba(125, 211, 252, 0.15);
}

.progress-bar {
  height: 100%;
  background: linear-gradient(90deg, #2563eb 0%, #7dd3fc 100%);
  border-radius: 6px;
  transition: width 1s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 0 20px rgba(125, 211, 252, 0.3);
}

@media (max-width: 992px) {
  .section {
    padding: 4rem 0;
  }

  .section-title {
    font-size: 2rem;
  }

  .skills-container {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .skills-category {
    padding: 2rem;
  }
}

@media (max-width: 576px) {
  .section-title {
    font-size: 1.6rem;
  }

  .category-title {
    font-size: 1.1rem;
  }

  .skills-container {
    gap: 1.5rem;
  }
}
</style>

