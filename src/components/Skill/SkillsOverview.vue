<template>
  <div>
    <div class="skills-category">
      <h3 class="category-title">
        <i class="fas fa-code"></i>
        Kỹ năng kỹ thuật
      </h3>
      <div class="skills-grid">
        <div v-for="(skill, index) in technicalSkills" :key="'tech-' + index" class="skill-card">
          <div class="skill-header">
            <div class="skill-icon" :style="{ backgroundColor: skill.color + '20' }">
              <i :class="skill.icon" :style="{ color: skill.color }"></i>
            </div>
            <h4 class="skill-name">{{ skill.name }}</h4>
          </div>
          <div class="skill-level">
            <div class="level-bar">
              <div
                class="level-progress"
                :style="{ width: skill.percentage + '%', backgroundColor: skill.color }"
              ></div>
            </div>
            <span class="level-percentage">{{ skill.percentage }}%</span>
          </div>
          <p class="skill-description">{{ skill.description }}</p>
          <div class="skill-tags">
            <span v-for="(tag, tagIndex) in skill.tags" :key="'tag-' + index + '-' + tagIndex" class="tag">
              {{ tag }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <div class="skills-category mt-5">
      <h3 class="category-title">
        <i class="fas fa-users"></i>
        Kỹ năng mềm
      </h3>
      <div class="skills-grid">
        <div v-for="(skill, index) in softSkills" :key="'soft-' + index" class="skill-card">
          <div class="skill-header">
            <div class="skill-icon" :style="{ backgroundColor: skill.color + '20' }">
              <i :class="skill.icon" :style="{ color: skill.color }"></i>
            </div>
            <h4 class="skill-name">{{ skill.name }}</h4>
          </div>
          <p class="skill-description">{{ skill.description }}</p>
          <div class="skill-level">
            <div class="level-bar">
              <div
                class="level-progress"
                :style="{ width: skill.percentage + '%', backgroundColor: skill.color }"
              ></div>
            </div>
            <span class="level-percentage">{{ skill.level }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  technicalSkills: {
    type: Array,
    default: () => [],
  },
  softSkills: {
    type: Array,
    default: () => [],
  },
})
</script>

<style scoped>
.skills-category {
  margin-bottom: 3rem;
}
.category-title {
  font-size: 1.75rem;
  color: #eef2ff;
  margin-bottom: 2rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-weight: 700;
}
.category-title i {
  color: #7dd3fc;
}
.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 2rem;
}
.skill-card {
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 10px 35px rgba(0,0,0,0.2);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  backdrop-filter: blur(10px);
}
.skill-card:hover {
  background: rgba(255,255,255,0.08);
  border-color: rgba(125, 211, 252, 0.3);
  box-shadow: 0 20px 50px rgba(13, 110, 253, 0.15);
  transform: translateY(-8px);
}
.skill-header {
  display: flex;
  align-items: center;
  margin-bottom: 1.25rem;
  gap: 1rem;
}
.skill-icon {
  width: 56px;
  height: 56px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.75rem;
  flex-shrink: 0;
}
.skill-name {
  font-size: 1.3rem;
  color: #eef2ff;
  margin: 0;
  font-weight: 700;
}
.skill-description {
  color: #cbd5e1;
  margin-bottom: 1.5rem;
  line-height: 1.6;
  font-size: 0.95rem;
}
.skill-level {
  margin-bottom: 1.5rem;
}
.level-bar {
  height: 10px;
  background-color: rgba(255,255,255,0.08);
  border-radius: 5px;
  margin-bottom: 0.75rem;
  overflow: hidden;
  box-shadow: inset 0 1px 3px rgba(0,0,0,0.2);
}
.level-progress {
  height: 100%;
  border-radius: 5px;
  transition: width 1s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
}
.level-progress::after {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  width: 10px;
  height: 100%;
  background: rgba(255,255,255,0.3);
  border-radius: 3px;
}
.level-percentage {
  font-size: 0.85rem;
  color: #cbd5e1;
  font-weight: 600;
}
.skill-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1rem;
}
.tag {
  background-color: rgba(125, 211, 252, 0.14);
  color: #7dd3fc;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
  border: 1px solid rgba(125, 211, 252, 0.25);
}
.mt-5 {
  margin-top: 3rem;
}
@media (max-width: 992px) {
  .skills-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 768px) {
  .skills-grid {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 576px) {
  .category-title {
    font-size: 1.5rem;
  }
  .tag {
    font-size: 0.7rem;
    padding: 0.2rem 0.6rem;
  }
}
</style>

