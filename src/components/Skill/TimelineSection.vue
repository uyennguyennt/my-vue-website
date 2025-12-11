<template>
  <div class="timeline">
    <div v-for="(exp, index) in experiences" :key="'exp-' + index" class="timeline-item">
      <div class="timeline-dot" :style="{ borderColor: exp.color }"></div>
      <div class="timeline-content">
        <span class="timeline-date">{{ exp.period }}</span>
        <h3 class="timeline-title">{{ exp.position }}</h3>
        <h4 class="timeline-company">
          <i class="fas fa-building"></i>
          {{ exp.company }}
          <span class="timeline-location">
            <i class="fas fa-map-marker-alt"></i>
            {{ exp.location }}
          </span>
        </h4>
        <p class="timeline-description">{{ exp.description }}</p>

        <div v-if="exp.responsibilities" class="responsibilities">
          <h5>Trách nhiệm chính:</h5>
          <ul>
            <li v-for="(resp, i) in exp.responsibilities" :key="'resp-' + index + '-' + i">
              {{ resp }}
            </li>
          </ul>
        </div>

        <div v-if="exp.achievements" class="achievements">
          <h5>Thành tựu:</h5>
          <ul>
            <li v-for="(ach, i) in exp.achievements" :key="'ach-' + index + '-' + i">
              {{ ach }}
            </li>
          </ul>
        </div>

        <div v-if="exp.technologies" class="technologies">
          <div class="tech-tags">
            <span v-for="(tech, i) in exp.technologies" :key="'tech-' + index + '-' + i" class="tech-tag">
              {{ tech }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  experiences: {
    type: Array,
    default: () => [],
  },
})
</script>

<style scoped>
.timeline {
  position: relative;
  max-width: 900px;
  margin: 0 auto;
  padding: 2rem 0;
}
.timeline::before {
  content: '';
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 2px;
  height: 100%;
  background-color: rgba(255,255,255,0.12);
}
.timeline-item {
  position: relative;
  margin-bottom: 3rem;
  width: 50%;
  padding: 0 2rem;
  box-sizing: border-box;
}
.timeline-item:nth-child(odd) {
  left: 0;
  padding-right: 4rem;
  text-align: right;
}
.timeline-item:nth-child(even) {
  left: 50%;
  padding-left: 4rem;
  text-align: left;
}
.timeline-dot {
  position: absolute;
  top: 20px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background-color: #0b1021;
  border: 3px solid;
  z-index: 1;
}
.timeline-item:nth-child(odd) .timeline-dot {
  right: -8px;
}
.timeline-item:nth-child(even) .timeline-dot {
  left: -8px;
}
.timeline-content {
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.1);
  padding: 2rem;
  border-radius: 16px;
  box-shadow: 0 10px 35px rgba(0,0,0,0.2);
  position: relative;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  backdrop-filter: blur(10px);
}
.timeline-content:hover {
  transform: translateY(-8px);
  background: rgba(255,255,255,0.08);
  border-color: rgba(125, 211, 252, 0.3);
  box-shadow: 0 20px 50px rgba(13, 110, 253, 0.15);
}
.timeline-date {
  display: inline-block;
  background-color: rgba(125, 211, 252, 0.12);
  color: #7dd3fc;
  font-size: 0.8rem;
  font-weight: 600;
  padding: 0.4rem 0.9rem;
  border-radius: 999px;
  margin-bottom: 1rem;
  border: 1px solid rgba(125, 211, 252, 0.25);
}
.timeline-title {
  font-size: 1.35rem;
  color: #eef2ff;
  margin: 0 0 0.5rem;
  font-weight: 700;
}
.timeline-company {
  font-size: 1.05rem;
  color: #cbd5e1;
  margin: 0 0 1.25rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
}
.timeline-location {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  margin-left: 1rem;
  font-size: 0.9em;
  color: #94a3b8;
}
.timeline-description {
  color: #cbd5e1;
  margin-bottom: 1rem;
  line-height: 1.6;
}
.responsibilities,
.achievements {
  margin-bottom: 1rem;
}
.responsibilities h5,
.achievements h5 {
  font-size: 1rem;
  color: #eef2ff;
  margin: 0 0 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.responsibilities ul,
.achievements ul {
  padding-left: 1.5rem;
  margin: 0;
}
.responsibilities li,
.achievements li {
  color: #cbd5e1;
  margin-bottom: 0.5rem;
  font-size: 0.95rem;
  line-height: 1.6;
}
.technologies {
  margin-top: 1rem;
}
.tech-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}
.tech-tag {
  background-color: rgba(125, 211, 252, 0.12);
  color: #7dd3fc;
  padding: 0.35rem 0.85rem;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 600;
  border: 1px solid rgba(125, 211, 252, 0.25);
  transition: all 0.2s ease;
}
.tech-tag:hover {
  background-color: rgba(125, 211, 252, 0.2);
  border-color: rgba(125, 211, 252, 0.4);
}
@media (max-width: 992px) {
  .timeline::before {
    left: 20px;
  }
  .timeline-item {
    width: 100%;
    padding: 0 0 0 50px;
    text-align: left !important;
    left: 0 !important;
  }
  .timeline-item:nth-child(odd),
  .timeline-item:nth-child(even) {
    padding-right: 0;
    padding-left: 50px;
  }
  .timeline-item:nth-child(odd) .timeline-dot,
  .timeline-item:nth-child(even) .timeline-dot {
    left: 12px;
    right: auto;
  }
}
@media (max-width: 576px) {
  .timeline-content {
    padding: 1.25rem;
  }
}
</style>

