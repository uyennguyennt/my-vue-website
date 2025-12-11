<template>
  <div class="personal-projects-page">
    <section class="page-hero">
      <div class="container hero-grid">
        <div class="hero-copy">
          <p class="pill">Portfolio · Dự Án</p>
          <h1 class="hero-title">Dự Án Cá Nhân</h1>
          <p class="hero-subtitle">Một số dự án tiêu biểu mà tôi đã thực hiện để rèn luyện kỹ năng lập trình và xây dựng sản phẩm thực tế.</p>
          <div class="hero-tags">
            <span class="chip">Frontend</span>
            <span class="chip">Backend</span>
            <span class="chip">Full-Stack</span>
            <span class="chip">UI/UX</span>
          </div>
        </div>
      </div>
    </section>

    <ProjectList
      :projects="projects"
      title="Các Dự Án"
      intro="Dưới đây là các dự án tôi đã hoàn thành trong quá trình học tập và phát triển kỹ năng lập trình."
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { projectsAPI } from '@/services/api';
import TranThiTamImage from '@/assets/images/unnamed.webp';
import PhpProjectImage from '@/assets/images/Screenshot 2025-11-20 003856.png';
import ProjectList from '@/components/Projects/ProjectList.vue';

// Default projects với hình ảnh local
const defaultProjects = [
  {
    id: 1,
    name: 'Website bán hàng (PHP)',
    description:
      'Website môn Dự án mẫu triển khai bằng PHP, triển khai trên hosting riêng.',
    tech: 'PHP, MySQL, Bootstrap',
    technologies: ['PHP', 'MySQL', 'Bootstrap'],
    role: 'Xây dựng giao diện và chức năng theo yêu cầu môn học',
    image: PhpProjectImage,
    demoUrl: 'http://toen.io.vn/myphp/public/',
    teamSize: 1,
    start: '01/2025',
    end: '01/2025',
  },
  {
    id: 2,
    name: 'Website trường học (HTML/CSS)',
    description:
      'Website cá nhân được xây dựng bằng HTML và CSS thuần, triển khai trên GitHub Pages.',
    tech: 'HTML, CSS',
    technologies: ['HTML', 'CSS'],
    role: 'Thiết kế giao diện và dàn layout, tối ưu hiển thị trên trình duyệt.',
    image: TranThiTamImage,
    demoUrl: 'https://uyennguyennt.github.io/my/index.html',
    teamSize: 1,
    start: '12/2024',
    end: '12/2024',
  },
];

const projects = ref([...defaultProjects]);

// Fetch additional projects from API
onMounted(async () => {
  try {
    const response = await projectsAPI.getAll();
    if (response.data && response.data.length > 0) {
      // Merge API projects with default projects
      const apiProjects = response.data.map(project => ({
        id: project.id,
        name: project.name,
        description: project.description,
        image: project.image,
        tech: project.technologies.join(', '),
        technologies: project.technologies,
        role: project.role || '',
        demoUrl: project.links?.demo || '',
        teamSize: project.teamSize,
        start: project.start,
        end: project.end,
      }));
      projects.value = [...defaultProjects, ...apiProjects];
    }
  } catch (error) {
    console.error('Error fetching projects:', error);
    // Keep default projects if API fails
  }
});
</script>

<style scoped>
.personal-projects-page {
  background: #0b1021;
  color: #e2e8f0;
}

.page-hero {
  position: relative;
  overflow: hidden;
  padding: 120px 0 90px;
  background: radial-gradient(circle at 20% 20%, rgba(13, 110, 253, 0.16), transparent 40%),
              radial-gradient(circle at 80% 0%, rgba(125, 211, 252, 0.16), transparent 35%),
              radial-gradient(circle at 60% 80%, rgba(168, 85, 247, 0.18), transparent 38%),
              linear-gradient(135deg, #0c1224 0%, #0f172a 60%, #0b1021 100%);
  margin-top: 70px;
}

.hero-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.5rem;
  align-items: center;
}

.hero-copy .pill {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.45rem 0.9rem;
  border-radius: 999px;
  background: rgba(125, 211, 252, 0.14);
  border: 1px solid rgba(125, 211, 252, 0.25);
  color: #cfe9ff;
  font-weight: 600;
  margin-bottom: 0.9rem;
  font-size: 0.9rem;
}

.hero-title {
  font-size: clamp(2.2rem, 3vw, 3.2rem);
  font-weight: 800;
  line-height: 1.15;
  margin-bottom: 0.8rem;
  color: #eef2ff;
}

.hero-subtitle {
  font-size: 1.05rem;
  color: #cbd5e1;
  line-height: 1.7;
  max-width: 720px;
  margin-bottom: 1.4rem;
}

.hero-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.5rem;
}

.chip {
  padding: 0.35rem 0.75rem;
  border-radius: 999px;
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.12);
  color: #cbd5e1;
  font-weight: 600;
  font-size: 0.85rem;
}

@media (max-width: 768px) {
  .page-hero {
    padding: 90px 0 70px;
  }
  
  .hero-title {
    font-size: 2rem;
  }
}

@media (max-width: 576px) {
  .hero-subtitle {
    font-size: 0.95rem;
  }
  
  .hero-tags {
    gap: 0.4rem;
  }
  
  .chip {
    font-size: 0.8rem;
    padding: 0.3rem 0.65rem;
  }
}
</style>