<template>
  <section class="section">
    <div class="container">
      <div class="section-head">
        <h2 class="section-title">Hành Trình & Kinh Nghiệm</h2>
        <p class="section-subtitle-main">Quá trình học tập và phát triển nghề nghiệp của tôi</p>
      </div>
      <div class="timeline-container">
        <div class="timeline-section">
          <h3 class="timeline-section-title">
            <span class="icon">💼</span>
            Kinh Nghiệm Làm Việc
          </h3>
          <div class="timeline">
            <div v-for="(exp, index) in experiences" :key="'exp-'+index" class="timeline-item">
              <div class="timeline-dot"></div>
              <div class="timeline-content">
                <span class="timeline-date">{{ exp.period }}</span>
                <h4 class="timeline-title">{{ exp.position }}</h4>
                <h5 class="timeline-company">{{ exp.company }}</h5>
                <p class="timeline-description">{{ exp.description }}</p>
              </div>
            </div>
          </div>
        </div>

        <div class="timeline-section">
          <h3 class="timeline-section-title">
            <span class="icon">🎓</span>
            Học Vấn
          </h3>
          <div class="timeline">
            <div v-for="(edu, index) in education" :key="'edu-'+index" class="timeline-item">
              <div class="timeline-dot"></div>
              <div class="timeline-content">
                <span class="timeline-date">{{ edu.period }}</span>
                <h4 class="timeline-title">{{ edu.degree }}</h4>
                <h5 class="timeline-company">{{ edu.school }}</h5>
                <p class="timeline-description">{{ edu.description }}</p>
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

const experiences = ref([
  {
    position: 'Sinh viên Web Developer',
    company: 'FPT Polytechnic Đà Nẵng',
    period: '2023 - Hiện tại',
    description: 'Học tập và thực hành về lập trình web: HTML, CSS, JavaScript, PHP, và các công nghệ Frontend/Backend.'
  },
  {
    position: 'Dự án cá nhân',
    company: 'Tự phát triển',
    period: '2023 - Hiện tại',
    description: 'Xây dựng các dự án nhỏ như website bán hàng, portfolio cá nhân, và ứng dụng web để rèn luyện kỹ năng.'
  }
])

const education = ref([
  {
    degree: 'Cao đẳng – Thiết kế Website & Lập trình Web',
    school: 'FPT Polytechnic Đà Nẵng',
    period: '2023 - 2025',
    description: 'Đang theo học chương trình 2 năm, tập trung vào Frontend, Backend, cơ sở dữ liệu và UI/UX.'
  },
  {
    degree: 'Tự học Lập trình Web',
    school: 'Online Platforms',
    period: '2022 - Hiện tại',
    description: 'Bổ sung kiến thức thông qua YouTube, w3schools, các khóa học thêm và các khóa học trực tuyến.'
  }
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

.section-subtitle-main {
  color: #cbd5e1;
  max-width: 700px;
  margin: 0 auto;
  font-size: 1.05rem;
  line-height: 1.65;
}

.timeline-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(420px, 1fr));
  gap: 3rem;
  margin-top: 2rem;
}

.timeline-section {
  position: relative;
}

.timeline-section-title {
  font-size: 1.35rem;
  margin-bottom: 2.5rem;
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

.timeline {
  position: relative;
  padding-left: 2.5rem;
}

.timeline::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0.7rem;
  width: 2px;
  height: 100%;
  background: linear-gradient(180deg, rgba(125, 211, 252, 0.5) 0%, rgba(125, 211, 252, 0.1) 100%);
}

.timeline-item {
  position: relative;
  padding-left: 2rem;
  margin-bottom: 2.5rem;
}

.timeline-item:last-child .timeline-content {
  margin-bottom: 0;
}

.timeline-dot {
  position: absolute;
  left: -1.15rem;
  top: 0.5rem;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: linear-gradient(135deg, #2563eb 0%, #7dd3fc 100%);
  border: 3px solid #0b1021;
  box-shadow: 0 0 20px rgba(125, 211, 252, 0.4);
  z-index: 2;
  transition: all 0.3s ease;
}

.timeline-item:hover .timeline-dot {
  transform: scale(1.2);
  box-shadow: 0 0 30px rgba(125, 211, 252, 0.6);
}

.timeline-content {
  background: rgba(15, 23, 42, 0.6);
  border-radius: 12px;
  padding: 2rem;
  border: 1px solid rgba(125, 211, 252, 0.15);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(10px);
  transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
  margin-bottom: 0.5rem;
}

.timeline-item:hover .timeline-content {
  transform: translateY(-4px);
  border-color: rgba(125, 211, 252, 0.25);
  background: rgba(15, 23, 42, 0.8);
}

.timeline-date {
  display: inline-block;
  background: rgba(125, 211, 252, 0.1);
  color: #7dd3fc;
  font-size: 0.85rem;
  font-weight: 600;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  border: 1px solid rgba(125, 211, 252, 0.2);
  margin-bottom: 1rem;
  letter-spacing: 0.5px;
}

.timeline-title {
  font-size: 1.2rem;
  margin-bottom: 0.35rem;
  color: #eef2ff;
  font-weight: 700;
}

.timeline-company {
  font-size: 0.95rem;
  color: #7dd3fc;
  margin-bottom: 0.75rem;
  font-weight: 600;
}

.timeline-description {
  color: #cbd5e1;
  line-height: 1.65;
  margin-bottom: 0;
  font-size: 0.95rem;
}

@media (max-width: 992px) {
  .section {
    padding: 4rem 0;
  }

  .section-title {
    font-size: 2rem;
  }

  .timeline-container {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }

  .timeline {
    padding-left: 2rem;
  }

  .timeline::before {
    left: 0.6rem;
  }

  .timeline-dot {
    left: -1.05rem;
  }
}

@media (max-width: 576px) {
  .section-title {
    font-size: 1.6rem;
  }

  .timeline-section-title {
    font-size: 1.1rem;
  }

  .timeline-content {
    padding: 1.5rem;
  }
}
</style>

