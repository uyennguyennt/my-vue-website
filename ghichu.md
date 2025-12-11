- Render: `post.title`, `post.category`, `post.date`, `post.readTime`, `post.image` và `v-for` qua `post.content` để tạo các đoạn văn trong DOM.

- `src/pages/PersonalProjects.vue` & `src/pages/Skills.vue`
	- `onMounted()` gọi `projectsAPI.getAll()`.
	- Kết quả `response.data` được map về dạng UI (mapping `technologies`, `demoUrl`, `teamSize`, `start`, `end`) và merge với `defaultProjects` nếu có.
	- Truyền dữ liệu xuống `src/components/Projects/ProjectList.vue`.

- `src/components/Projects/ProjectList.vue`
	- Props: `projects`, `title`, `intro`.
	- Lặp `v-for` và render `ProjectsCard.vue` cho từng project.

- `src/components/Projects/ProjectsCard.vue`
	- Props: `project`.
	- Render các trường: `image`, `name`, `description`, `technologies`, `teamSize`, `start`, `end`, `role`, và các button `demo` / `source`.

- `src/pages/ContactPage.vue`
	- Template: compose `ContactInfo` + `ContactForm`.

- `src/components/Contact/ContactForm.vue`
	- Reactive state: `form`, `loading`, `submitted`, `error`.
	- `handleSubmit()` thực hiện:
		1. Trim & validate dữ liệu (email regex).
		2. Gọi `contactsAPI.create(formData)`.
		3. Nếu thành công: `submitted=true`, reset `form`, scroll đến thông báo; nếu lỗi: set `error`.
	- Template hiển thị trạng thái tương ứng (loading spinner, success message, error message).

- `src/services/api.js`
	- Hàm chính `apiCall(endpoint, options)` đóng vai trò wrapper cho `fetch`, xử lý `Content-Type`, parse JSON, xử lý lỗi chung và log.
	- Exports cụ thể:
		- `postsAPI.getAll()` -> `apiCall('/posts')`
		- `postsAPI.getBySlug(slug)` -> `apiCall(`/posts/${slug}`)`
		- `projectsAPI.getAll()` -> `apiCall('/projects')`
		- `projectsAPI.getFeatured()` -> `apiCall('/projects/featured')`
		- `contactsAPI.create(data)` -> `apiCall('/contacts', { method: 'POST', body: JSON.stringify(data) })`

### Pattern render chung
- Route -> Page component mount -> `onMounted()` -> gọi `services/api.js` -> backend -> DB -> trả JSON -> Page xử lý/map dữ liệu -> gán reactive state -> truyền props xuống child components -> child render DOM.
- Child components thường không gọi API trực tiếp (trừ `LatestPostsSection` là component con có gọi API), mà nhận dữ liệu qua props.

---

Nếu bạn muốn, tôi sẽ chèn phần này vào `node.md` tương ứng, hoặc tạo thêm sơ đồ Mermaid riêng cho mỗi trang (ví dụ Posts, Projects, Contact).