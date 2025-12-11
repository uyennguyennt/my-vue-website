<template>
  <div class="contact-page">
    <section class="page-hero">
      <div class="container hero-grid">
        <div class="hero-copy">
          <p class="pill">Portfolio · Liên Hệ</p>
          <h1 class="hero-title">Hãy Liên Hệ Với Tôi</h1>
          <p class="hero-subtitle">Tôi luôn sẵn sàng nghe các cơ hội hợp tác mới, đề xuất dự án hoặc chỉ muốn nói chuyện về phát triển web.</p>
          <div class="hero-cta">
            <a href="#contact-form" class="btn btn-primary">Gửi tin nhắn</a>
            <a href="mailto:uyen94834@gmail.com" class="btn btn-ghost">Email trực tiếp</a>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container contact-layout">
        <ContactInfo />
        <ContactForm />
      </div>
    </section>
  </div>
</template>

<script setup>
import ContactInfo from '@/components/Contact/ContactInfo.vue'
import ContactForm from '@/components/Contact/ContactForm.vue'
</script>

<style scoped>
.contact-page {
  margin-top: 70px;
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
}

.hero-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.5rem;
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
  margin-bottom: 2rem;
}

.hero-cta {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.btn {
  padding: 0.85rem 1.8rem;
  border-radius: 10px;
  font-weight: 600;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
  border: 1px solid transparent;
  font-size: 0.95rem;
  cursor: pointer;
}

.btn-primary {
  background: linear-gradient(135deg, #3b82f6, #2563eb);
  color: #fff;
  border: 1px solid rgba(59, 130, 246, 0.5);
  box-shadow: 0 10px 30px rgba(59, 130, 246, 0.2);
}

.btn-primary:hover {
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
  box-shadow: 0 15px 40px rgba(59, 130, 246, 0.3);
  transform: translateY(-2px);
}

.btn-ghost {
  background: rgba(255, 255, 255, 0.08);
  color: #e2e8f0;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.btn-ghost:hover {
  background: rgba(255, 255, 255, 0.12);
  border-color: rgba(255, 255, 255, 0.3);
  color: #fff;
}

.section {
  padding: 5rem 0;
}

.contact-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 1.1fr);
  gap: 3rem;
}

@media (max-width: 992px) {
  .contact-layout {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .page-hero {
    padding: 90px 0 70px;
  }
  
  .hero-title {
    font-size: 2rem;
  }
  
  .hero-cta {
    flex-direction: column;
  }
  
  .btn {
    width: 100%;
  }
}

@media (max-width: 576px) {
  .hero-subtitle {
    font-size: 0.95rem;
  }
  
  .section {
    padding: 3.5rem 0;
  }
}
</style>
