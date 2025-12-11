<template>
  <div id="contact-form" class="contact-form-card">
    <h2 class="section-title">Gửi tin nhắn cho tôi</h2>
    <p class="form-subtitle">Tôi sẽ cố gắng phản hồi trong vòng 24-48 giờ</p>

    <form @submit.prevent="handleSubmit">
      <div class="form-row">
        <div class="form-group">
          <label for="name">
            <span class="label-text">Họ và tên</span>
            <span class="required">*</span>
          </label>
          <input 
            id="name" 
            v-model="form.name" 
            type="text" 
            placeholder="Nguyễn Văn A" 
            required 
          />
        </div>

        <div class="form-group">
          <label for="email">
            <span class="label-text">Email</span>
            <span class="required">*</span>
          </label>
          <input 
            id="email" 
            v-model="form.email" 
            type="email" 
            placeholder="your.email@example.com" 
            required 
          />
        </div>
      </div>

      <div class="form-group">
        <label for="subject">
          <span class="label-text">Chủ đề</span>
          <span class="required">*</span>
        </label>
        <input 
          id="subject" 
          v-model="form.subject" 
          type="text" 
          placeholder="Mục đích của bạn (VD: Cơ hội hợp tác, Câu hỏi...)" 
          required 
        />
      </div>

      <div class="form-group">
        <label for="message">
          <span class="label-text">Nội dung tin nhắn</span>
          <span class="required">*</span>
        </label>
        <textarea 
          id="message" 
          v-model="form.message" 
          rows="5" 
          placeholder="Vui lòng cho biết chi tiết về yêu cầu của bạn..." 
          required
        ></textarea>
      </div>

      <div class="form-actions">
        <button type="submit" class="btn btn-primary" :disabled="loading">
          <i class="fas" :class="loading ? 'fa-spinner fa-spin' : 'fa-paper-plane'"></i>
          {{ loading ? 'Đang gửi...' : 'Gửi tin nhắn' }}
        </button>
      </div>

      <transition name="fade">
        <p v-if="submitted" class="success-text">
          <i class="fas fa-check-circle"></i>
          Cảm ơn bạn đã liên hệ! Tôi sẽ phản hồi sớm nhất có thể.
        </p>
      </transition>

      <transition name="fade">
        <p v-if="error" class="error-text">
          <i class="fas fa-exclamation-circle"></i>
          {{ error }}
        </p>
      </transition>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { contactsAPI } from '@/services/api'

const form = ref({
  name: '',
  email: '',
  subject: '',
  message: '',
})

const submitted = ref(false)
const loading = ref(false)
const error = ref(null)

const handleSubmit = async () => {
  try {
    loading.value = true
    error.value = null
    submitted.value = false
    
    // Trim và validate dữ liệu trước khi gửi
    const formData = {
      name: form.value.name.trim(),
      email: form.value.email.trim().toLowerCase(),
      subject: form.value.subject.trim(),
      message: form.value.message.trim(),
    }
    
    // Validate email cơ bản ở frontend
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      error.value = 'Email không hợp lệ. Vui lòng nhập đúng định dạng email (ví dụ: name@example.com)'
      loading.value = false
      return
    }
    
    console.log('📤 Sending contact form:', formData)
    
    const response = await contactsAPI.create(formData)
    
    console.log('✅ Contact form response:', response)
    
    if (response.success) {
  submitted.value = true
      // Reset form
      form.value = {
        name: '',
        email: '',
        subject: '',
        message: '',
      }
      
      // Scroll to success message
      setTimeout(() => {
        const formElement = document.querySelector('.contact-form-card')
        if (formElement) {
          formElement.scrollIntoView({ behavior: 'smooth', block: 'center' })
        }
      }, 100)
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        submitted.value = false
      }, 5000)
    } else {
      error.value = response.message || 'Có lỗi xảy ra khi gửi form. Vui lòng thử lại.'
    }
  } catch (err) {
    let errorMessage = 'Có lỗi xảy ra khi gửi form. Vui lòng thử lại.'
    
    if (err.message) {
      errorMessage = err.message
    } else if (err instanceof TypeError && err.message.includes('fetch')) {
      errorMessage = 'Không thể kết nối đến server. Vui lòng kiểm tra backend server đang chạy.'
    }
    
    // Hiển thị lỗi validation cụ thể
    if (errorMessage.includes('email') || errorMessage.includes('Email')) {
      errorMessage = 'Email không hợp lệ. Vui lòng kiểm tra lại địa chỉ email.'
    } else if (errorMessage.includes('required') || errorMessage.includes('không hợp lệ')) {
      errorMessage = 'Vui lòng điền đầy đủ tất cả các trường bắt buộc.'
    }
    
    error.value = errorMessage
    console.error('❌ Error submitting contact form:', err)
    submitted.value = false
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.contact-form-card {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 2.5rem;
  box-shadow: 0 10px 35px rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(10px);
}

.section-title {
  font-size: 1.8rem;
  margin-bottom: 0.5rem;
  color: #eef2ff;
  font-weight: 700;
}

.form-subtitle {
  color: #cbd5e1;
  margin-bottom: 2rem;
  font-size: 0.95rem;
}

.form-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem;
  margin-bottom: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  margin-bottom: 1.5rem;
}

.form-group:last-of-type {
  margin-bottom: 0;
}

.form-group label {
  font-weight: 600;
  margin-bottom: 0.75rem;
  color: #eef2ff;
  font-size: 0.95rem;
  display: flex;
  align-items: center;
  gap: 0.3rem;
}

.label-text {
  display: block;
}

.required {
  color: #ef4444;
}

.form-group input,
.form-group textarea {
  padding: 0.9rem 1.1rem;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.05);
  font-size: 0.95rem;
  outline: none;
  transition: all 0.3s ease;
  font-family: inherit;
  color: #eef2ff;
}

.form-group input::placeholder,
.form-group textarea::placeholder {
  color: rgba(255, 255, 255, 0.4);
}

.form-group input:focus,
.form-group textarea:focus {
  border-color: rgba(125, 211, 252, 0.4);
  background: rgba(255, 255, 255, 0.08);
  box-shadow: 0 0 0 3px rgba(125, 211, 252, 0.1);
}

.form-actions {
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
  flex-wrap: wrap;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  padding: 0.95rem 2rem;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  text-decoration: none;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  font-size: 0.95rem;
  font-weight: 700;
  font-family: inherit;
}

.btn-primary {
  background: linear-gradient(135deg, #3b82f6, #2563eb);
  color: #fff;
  border: 1px solid rgba(59, 130, 246, 0.5);
  box-shadow: 0 10px 30px rgba(59, 130, 246, 0.2);
}

.btn-primary:hover:not(:disabled) {
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
  box-shadow: 0 15px 40px rgba(59, 130, 246, 0.3);
  transform: translateY(-2px);
}

.btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.success-text {
  color: #10b981;
  font-size: 0.95rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 1.5rem 0 0;
  padding: 1rem;
  background: rgba(16, 185, 129, 0.1);
  border: 1px solid rgba(16, 185, 129, 0.2);
  border-radius: 10px;
}

.error-text {
  color: #ef4444;
  font-size: 0.95rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 1.5rem 0 0;
  padding: 1rem;
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid rgba(239, 68, 68, 0.2);
  border-radius: 10px;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@media (max-width: 768px) {
  .form-row {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 576px) {
  .contact-form-card {
    padding: 2rem;
  }
  
  .section-title {
    font-size: 1.5rem;
  }
  
  .btn {
    width: 100%;
  }
}
</style>
