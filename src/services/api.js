const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Helper function for API calls
async function apiCall(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  try {
    console.log(`🌐 API Call: ${options.method || 'GET'} ${url}`);
    
    const response = await fetch(url, config);
    
    // Check if response is JSON
    const contentType = response.headers.get('content-type');
    let data;
    
    if (contentType && contentType.includes('application/json')) {
      data = await response.json();
    } else {
      const text = await response.text();
      throw new Error(`Unexpected response: ${text}`);
    }
    
    console.log(`📥 API Response (${response.status}):`, data);
    
    if (!response.ok) {
      // Handle validation errors (400)
      if (response.status === 400 && data.errors) {
        const errorMessages = data.errors.map(err => err.msg || err.message).join(', ');
        throw new Error(errorMessages || data.message || 'Dữ liệu không hợp lệ');
      }
      throw new Error(data.message || `API request failed with status ${response.status}`);
    }
    
    return data;
  } catch (error) {
    console.error('❌ API Error:', error);
    
    // Provide more helpful error messages
    if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
      throw new Error('Không thể kết nối đến server. Vui lòng kiểm tra backend server đang chạy tại http://localhost:5000');
    }
    
    throw error;
  }
}

// Posts API
export const postsAPI = {
  getAll: () => apiCall('/posts'),
  getBySlug: (slug) => apiCall(`/posts/${slug}`),
};

// Projects API
export const projectsAPI = {
  getAll: () => apiCall('/projects'),
  getFeatured: () => apiCall('/projects/featured'),
  getById: (id) => apiCall(`/projects/${id}`),
};

// Contacts API
export const contactsAPI = {
  create: (data) => apiCall('/contacts', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
};

export default {
  posts: postsAPI,
  projects: projectsAPI,
  contacts: contactsAPI,
};

