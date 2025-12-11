<template>
  <div class="skills-page">
    <SkillHero />
    
    <section class="section">
      <div class="container">
        <SkillsOverview :technical-skills="technicalSkills" :soft-skills="softSkills" />
      </div>
    </section>

    <section class="section">
      <div class="container">
        <h2 class="section-title">Công cụ & Công nghệ</h2>
        <ToolsSection :tools="tools" />
      </div>
    </section>

    <section class="section">
      <div class="container">
        <h2 class="section-title">Kinh nghiệm làm việc</h2>
        <TimelineSection :experiences="experiences" />
      </div>
    </section>

    <ProjectList
      :projects="projects"
      title="Dự án liên quan"
      intro="Các dự án tôi đã thực hiện để rèn luyện kỹ năng và áp dụng các kiến thức đã học vào thực tế."
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { projectsAPI } from '@/services/api'
import SkillHero from '@/components/Skill/SkillHero.vue'
import SkillsOverview from '@/components/Skill/SkillsOverview.vue'
import ToolsSection from '@/components/Skill/ToolsSection.vue'
import TimelineSection from '@/components/Skill/TimelineSection.vue'
import ProjectList from '@/components/Projects/ProjectList.vue'
import TranThiTamImage from '@/assets/images/unnamed.webp'
import PhpProjectImage from '@/assets/images/Screenshot 2025-11-20 003856.png'

// Sample data - replace with your actual data
const technicalSkills = ref([
  {
    name: 'Frontend Development',
    icon: 'fab fa-vuejs',
    percentage: 85,
    color: '#42b883',
    description: 'Phát triển giao diện người dùng với các framework hiện đại',
    tags: ['Vue.js', 'React', 'HTML5', 'CSS3', 'JavaScript', 'TypeScript'],
  },
  {
    name: 'Backend Development',
    icon: 'fas fa-server',
    percentage: 75,
    color: '#68a063',
    description: 'Xây dựng API và xử lý logic phía server',
    tags: ['Node.js', 'Express', 'Python', 'Django', 'REST API', 'GraphQL'],
  },
  {
    name: 'Database',
    icon: 'fas fa-database',
    percentage: 70,
    color: '#336791',
    description: 'Thiết kế và quản lý cơ sở dữ liệu',
    tags: ['MongoDB', 'MySQL', 'PostgreSQL', 'Firebase'],
  },
  {
    name: 'UI/UX Design',
    icon: 'fas fa-paint-brush',
    percentage: 65,
    color: '#a05195',
    description: 'Thiết kế giao diện và trải nghiệm người dùng',
    tags: ['Figma', 'Adobe XD', 'Responsive Design', 'Material UI'],
  },
])

const softSkills = ref([
  {
    name: 'Làm việc nhóm',
    icon: 'fas fa-users',
    level: 'Rất tốt',
    percentage: 90,
    color: '#4CAF50',
    description:
      'Khả năng làm việc hiệu quả trong nhóm, phối hợp tốt với các thành viên khác để đạt được mục tiêu chung.',
  },
  {
    name: 'Giao tiếp',
    icon: 'fas fa-comments',
    level: 'Tốt',
    percentage: 85,
    color: '#2196F3',
    description: 'Kỹ năng giao tiếp rõ ràng, hiệu quả cả bằng văn bản và lời nói.',
  },
  {
    name: 'Giải quyết vấn đề',
    icon: 'fas fa-lightbulb',
    level: 'Tốt',
    percentage: 88,
    color: '#FFC107',
    description: 'Khả năng phân tích vấn đề và đưa ra giải pháp hiệu quả.',
  },
  {
    name: 'Quản lý thời gian',
    icon: 'fas fa-clock',
    level: 'Tốt',
    percentage: 85,
    color: '#9C27B0',
    description: 'Tổ chức và ưu tiên công việc để đảm bảo hoàn thành đúng hạn.',
  },
  {
    name: 'Lãnh đạo',
    icon: 'fas fa-user-tie',
    level: 'Khá',
    percentage: 75,
    color: '#F44336',
    description: 'Khả năng dẫn dắt và truyền cảm hứng cho người khác.',
  },
  {
    name: 'Sáng tạo',
    icon: 'fas fa-magic',
    level: 'Tốt',
    percentage: 82,
    color: '#E91E63',
    description: 'Khả năng nghĩ ra những ý tưởng mới và đổi mới trong công việc.',
  },
])

const tools = ref([
  { name: 'Visual Studio Code', icon: 'fas fa-code', bgColor: '#007ACC' },
  { name: 'Git', icon: 'fab fa-git-alt', bgColor: '#F05032' },
  { name: 'GitHub', icon: 'fab fa-github', bgColor: '#181717' },
  { name: 'Docker', icon: 'fab fa-docker', bgColor: '#2496ED' },
  { name: 'Figma', icon: 'fab fa-figma', bgColor: '#F24E1E' },
])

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
]

const projects = ref([...defaultProjects])

// Fetch additional projects from API
onMounted(async () => {
  try {
    const response = await projectsAPI.getAll()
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
      }))
      projects.value = [...defaultProjects, ...apiProjects]
    }
  } catch (error) {
    console.error('Error fetching projects:', error)
    // Keep default projects if API fails
  }
})

const experiences = ref([
  {
    position: 'Sinh viên Web Developer',
    company: 'FPT Polytechnic Đà Nẵng',
    location: 'Đà Nẵng, Việt Nam',
    period: '2024 - Hiện tại',
    color: '#3498db',
    description:
      'Đang học ngành Thiết kế Website & Lập trình Web. Thực hành nhiều dự án thật để rèn luyện kỹ năng Frontend và Backend.',
    responsibilities: [
      'Học và thực hành HTML, CSS, JavaScript, PHP, MySQL',
      'Tham gia các bài tập lớn và dự án nhóm theo Scrum',
      'Xây dựng nhiều trang web theo yêu cầu từng môn học',
      'Tự phát triển các dự án cá nhân để nâng cao kỹ năng',
    ],
    achievements: [
      'Tiến bộ nhanh trong tư duy lập trình',
      'Hoàn thành nhiều bài tập lớn của các môn Web',
      'Bắt đầu thành thạo Vue 3 và PHP',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL', 'Vue.js'],
  },
  {
    position: 'Dự án mẫu – Website Bán Giày UyênShoes',
    company: 'Tự phát triển',
    location: 'Đà Nẵng, Việt Nam',
    period: '2025',
    color: '#e67e22',
    description: 'Xây dựng website bán giày nữ với giao diện hiện đại và chức năng thương mại điện tử cơ bản.',
    responsibilities: [
      'Thiết kế giao diện: trang chủ, danh mục, chi tiết sản phẩm, giỏ hàng',
      'Xử lý giỏ hàng: thêm, sửa số lượng, xóa sản phẩm',
      'Đăng ký, đăng nhập bằng PHP + session',
      'Đọc dữ liệu sản phẩm từ JSON thay vì database',
    ],
    achievements: [
      'Website hoàn chỉnh hoạt động mượt trên PC & Mobile',
      'Được giảng viên đánh giá tốt trong môn học',
      'UI/UX hiện đại giống Shopee',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'JSON'],
  },
  {
    position: 'Dự án môn học – Web Portfolio Framework',
    company: 'Bài môn Web',
    location: 'Đà Nẵng, Việt Nam',
    period: '2025',
    color: '#9b59b6',
    description: 'Xây dựng portfolio cá nhân sử dụng Framework (Vue 3). Giao diện đẹp, nhẹ và chuyên nghiệp.',
    responsibilities: [
      'Thiết kế layout theo phong cách hiện đại',
      'Sử dụng Composition API để quản lý dữ liệu',
      'Tạo trang: About, Skills, Experience, Projects, Contact',
      'Triển khai portfolio lên hosting',
    ],
    achievements: [
      'Portfolio hoàn chỉnh, có thể dùng để xin thực tập',
      'Tối ưu nhiều hiệu ứng animation và responsive',
      'Code theo chuẩn clean code',
    ],
    technologies: ['Vue.js', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    position: 'Dự án môn học – Website Trường Học',
    company: 'Bài tập ',
    location: 'Đà Nẵng, Việt Nam',
    period: '2025',
    color: '#2ecc71',
    description: 'Xây dựng website giới thiệu trường học với thông tin khoa, ngành, sự kiện và liên hệ.',
    responsibilities: [
      'Thiết kế giao diện theo phong cách giáo dục',
      'Tạo trang giới thiệu trường, tin tức, tuyển sinh, liên hệ',
      'Tối ưu giao diện cho thiết bị di động',
      'Dựng toàn bộ layout bằng HTML và CSS',
    ],
    achievements: [
      'Giao diện sạch sẽ, dễ nhìn và phù hợp chủ đề giáo dục',
      'Hoàn thành đúng tiến độ và đạt điểm tốt',
      'Tối ưu code HTML/CSS gọn, dễ bảo trì',
    ],
    technologies: ['HTML', 'CSS'],
  },
  {
    position: 'Dự án cá nhân – Website Bán Xe Máy',
    company: 'Tự phát triển',
    location: 'Đà Nẵng, Việt Nam',
    period: '2025',
    color: '#1abc9c',
    description: 'Thiết kế website bán xe với danh mục xe, thông số kỹ thuật và chức năng xem chi tiết sản phẩm.',
    responsibilities: [
      'Tạo trang danh sách xe và chi tiết xe',
      'Thêm tính năng lọc theo giá và loại xe',
      'Thiết kế giao diện mạnh mẽ phù hợp chủ đề xe',
      'Responsive toàn bộ website',
    ],
    achievements: [
      'Website trực quan, dễ sử dụng',
      'Là dự án cá nhân giúp luyện kỹ năng UI/UX',
      'Tối ưu tốt cho mobile',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP'],
  },
  {
    position: 'Dự án cá nhân – Website Bán Đồng Hồ',
    company: 'Tự phát triển',
    location: 'Đà Nẵng, Việt Nam',
    period: '2025',
    color: '#f39c12',
    description: 'Website quảng cáo và bán đồng hồ với hình ảnh sắc nét và bố cục sang trọng.',
    responsibilities: [
      'Thiết kế banner, slider và bố cục trang sản phẩm',
      'Tạo trang giới thiệu Bộ Sưu Tập đồng hồ',
      'Thêm các mục: chính sách – bảo hành – liên hệ',
      'Tối ưu SEO cơ bản cho trang',
    ],
    achievements: [
      'Hoàn thiện website bán đồng hồ đẹp và chuyên nghiệp',
      'Hình ảnh chất lượng, màu sắc sang trọng',
      'Thực hành SEO on-page trong dự án',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP'],
  },
])
</script>

<style scoped>
.skills-page {
  margin-top: 70px;
  background: #0b1021;
  color: #e2e8f0;
}

.section {
  padding: 5rem 0;
}

.section-title {
  font-size: 2rem;
  margin-bottom: 3rem;
  color: #eef2ff;
  font-weight: 800;
  letter-spacing: -0.5px;
}

@media (max-width: 768px) {
  .section {
    padding: 4rem 0;
  }
  
  .section-title {
    font-size: 1.75rem;
    margin-bottom: 2.5rem;
  }
}

@media (max-width: 576px) {
  .section {
    padding: 3.5rem 0;
  }
  
  .section-title {
    font-size: 1.5rem;
    margin-bottom: 2rem;
  }
}
</style>