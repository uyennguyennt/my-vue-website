import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Post from '../models/Post.js';
import Project from '../models/Project.js';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio';

// Sample posts data
const samplePosts = [
  {
    slug: 'vue-3-composition-api',
    title: 'Giới thiệu về Vue 3 Composition API',
    excerpt: 'Tìm hiểu về Composition API trong Vue 3 và cách sử dụng nó để xây dựng ứng dụng hiện đại. Composition API giúp code dễ đọc và bảo trì hơn.',
    category: 'Vue.js',
    readTime: 5,
    image: 'https://via.placeholder.com/600x400/42b883/ffffff?text=Vue+3+Composition+API',
    content: [
      'Vue 3 Composition API là một cách tiếp cận mới để tổ chức logic trong các component Vue. Thay vì sử dụng Options API như trong Vue 2, Composition API cho phép chúng ta nhóm logic liên quan lại với nhau.',
      'Một trong những lợi ích chính của Composition API là khả năng tái sử dụng logic. Chúng ta có thể tạo các composable functions để chia sẻ logic giữa các component khác nhau.',
      'Composition API cũng cung cấp TypeScript support tốt hơn, giúp phát triển ứng dụng lớn dễ dàng hơn.'
    ],
    date: new Date('2025-01-15'),
    published: true,
  },
  {
    slug: 'nodejs-restful-api',
    title: 'Xây dựng RESTful API với Node.js và Express',
    excerpt: 'Hướng dẫn chi tiết về cách tạo RESTful API sử dụng Node.js và Express framework. Từ setup cơ bản đến các best practices.',
    category: 'Backend',
    readTime: 8,
    image: 'https://via.placeholder.com/600x400/68a063/ffffff?text=Node.js+RESTful+API',
    content: [
      'Node.js là một runtime environment cho phép chạy JavaScript trên server. Kết hợp với Express framework, chúng ta có thể xây dựng các RESTful API mạnh mẽ và hiệu quả.',
      'Trong bài viết này, chúng ta sẽ tìm hiểu cách setup một Express server, tạo các routes, xử lý middleware, và kết nối với database MongoDB.',
      'Chúng ta cũng sẽ học về các best practices như error handling, validation, và security để đảm bảo API của chúng ta an toàn và dễ bảo trì.'
    ],
    date: new Date('2025-01-10'),
    published: true,
  },
  {
    slug: 'responsive-design-css',
    title: 'Responsive Design với CSS Grid và Flexbox',
    excerpt: 'Các kỹ thuật và best practices để tạo giao diện responsive với CSS Grid và Flexbox. Học cách tạo layout linh hoạt cho mọi kích thước màn hình.',
    category: 'Frontend',
    readTime: 6,
    image: 'https://via.placeholder.com/600x400/3498db/ffffff?text=Responsive+Design',
    content: [
      'Responsive design là một kỹ thuật quan trọng trong phát triển web hiện đại. Với sự đa dạng của các thiết bị, việc tạo giao diện có thể hoạt động tốt trên mọi kích thước màn hình là điều cần thiết.',
      'CSS Grid và Flexbox là hai công cụ mạnh mẽ giúp chúng ta tạo layout responsive một cách dễ dàng. Grid phù hợp cho layout 2 chiều, trong khi Flexbox tốt cho layout 1 chiều.',
      'Trong bài viết này, chúng ta sẽ khám phá các kỹ thuật sử dụng Grid và Flexbox để tạo responsive design, bao gồm media queries, auto-fit, và minmax().'
    ],
    date: new Date('2025-01-05'),
    published: true,
  },
];

// Sample projects data
const sampleProjects = [
  {
    name: 'Website bán hàng UyênShoes',
    description: 'Website bán giày nữ với giao diện hiện đại và chức năng thương mại điện tử cơ bản.',
    image: 'https://via.placeholder.com/600x400/e67e22/ffffff?text=UyenShoes',
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'JSON'],
    teamSize: 1,
    startDate: new Date('2025-01-01'),
    endDate: new Date('2025-01-20'),
    role: 'Full-stack Developer',
    links: {
      demo: '#',
      source: '#',
    },
    featured: true,
  },
  {
    name: 'Portfolio Framework (Vue 3)',
    description: 'Xây dựng portfolio cá nhân sử dụng Framework Vue 3. Giao diện đẹp, nhẹ và chuyên nghiệp.',
    image: 'https://via.placeholder.com/600x400/9b59b6/ffffff?text=Portfolio',
    technologies: ['Vue.js', 'HTML', 'CSS', 'JavaScript'],
    teamSize: 1,
    startDate: new Date('2025-01-01'),
    endDate: new Date('2025-01-15'),
    role: 'Frontend Developer',
    links: {
      demo: '#',
      source: '#',
    },
    featured: true,
  },
  {
    name: 'Website Trường Học',
    description: 'Xây dựng website giới thiệu trường học với thông tin khoa, ngành, sự kiện và liên hệ.',
    image: 'https://via.placeholder.com/600x400/2ecc71/ffffff?text=School+Website',
    technologies: ['HTML', 'CSS'],
    teamSize: 1,
    startDate: new Date('2025-01-01'),
    endDate: new Date('2025-01-10'),
    role: 'Frontend Developer',
    links: {
      demo: '#',
      source: '#',
    },
    featured: false,
  },
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Post.deleteMany({});
    await Project.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Insert sample posts
    const posts = await Post.insertMany(samplePosts);
    console.log(`✅ Inserted ${posts.length} posts`);

    // Insert sample projects
    const projects = await Project.insertMany(sampleProjects);
    console.log(`✅ Inserted ${projects.length} projects`);

    console.log('\n🎉 Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();

