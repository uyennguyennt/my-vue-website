# Node.md

Tài liệu này mô tả luồng xử lý (request -> response) và cách các hàm/komponent render ra các trang trong dự án `vite-project` (tiếng Việt).

**Mục lục**
- Tổng quan kiến trúc
- Backend (server.js, routes, models)
- Frontend (vite, router, pages, components)
- Dòng xử lý cụ thể (ví dụ: danh sách bài viết, chi tiết bài viết, dự án, liên hệ)
- Cách các hàm render/ cập nhật DOM
- Debug & mở rộng

---

## Tổng quan kiến trúc
- Dự án là một ứng dụng web tách rõ Frontend (Vite + Vue) và Backend (Node.js/Express). Frontend nằm trong `vite-project/` (thư mục gốc của repo), backend nằm trong `vite-project/backend/`.
- Backend cung cấp API JSON (ví dụ: `/api/posts`, `/api/projects`, `/api/contacts`) và thao tác với cơ sở dữ liệu thông qua các model (`backend/models/`).
- Frontend dùng `src/services/api.js` làm lớp truy cập API, các `pages/` và `components/` nhận dữ liệu qua service này rồi render ra DOM.

## Backend: luồng xử lý chung
1. Client gửi HTTP request (GET/POST/PUT/DELETE) tới server (ví dụ: `GET /api/posts`).
2. `server.js` (entry) cấu hình Express, các middleware (bodyParser, CORS nếu có), và mount router từ `backend/routes/*.js`.
3. Router tương ứng (ví dụ: `routes/posts.js`) nhận request, gọi controller hoặc trực tiếp tương tác model (ví dụ `Post` trong `models/Post.js`).
4. Model (ví dụ: `Post.js`) định nghĩa schema/logic (nếu dùng Mongoose). Các phương thức CRUD được dùng để truy vấn DB.
5. Router trả về JSON (ví dụ: res.json(posts) hoặc lỗi với status code phù hợp).
6. Nếu có seed script (`backend/scripts/seed.js`), nó khởi tạo dữ liệu mẫu giúp frontend hiển thị khi dev.

Gợi ý file liên quan:
- `backend/server.js` — cấu hình server và mount routes
- `backend/routes/posts.js|projects.js|contacts.js` — routes REST
- `backend/models/Post.js|Project.js|Contact.js` — định nghĩa model

## Frontend: luồng render chung
1. Người dùng mở trang — Vite serve static `index.html` và load bundle JS.
2. `src/main.ts` khởi tạo Vue app, mount router và global components nếu có.
3. Khi người dùng chuyển route (ví dụ `/posts`), Vue Router (đường dẫn trong `src/router/`) sẽ mount page component tương ứng (`pages/Posts.vue`).
4. Page component (ví dụ `Posts.vue`) trong `setup()` hoặc `mounted()` gọi `src/services/api.js` để fetch dữ liệu.
5. `services/api.js` thực hiện `fetch` tới endpoint backend (`/api/posts`), nhận JSON về.
6. Page/component nhận dữ liệu, lưu vào `ref`/`reactive` state, và template Vue sẽ re-render tự động dựa trên reactive state.
7. Các child components (ví dụ `PostCard.vue`) nhận props và render UI nhỏ hơn.

Gợi ý file liên quan:
- `src/main.ts` — entry Vue
- `src/services/api.js` — wrapper gọi API
- `src/pages/*.vue` — view-level components (ví dụ `Posts.vue`, `PostDetail.vue`)
- `src/components/*` — thành phần UI tái sử dụng (ví dụ `PostCard.vue`, `PostDetailContent.vue`)

## Ví dụ cụ thể: Danh sách bài viết (Posts)
1. Người dùng truy cập trang danh sách bài viết (component `src/pages/Posts.vue`, đường dẫn UI thường là `/bai-viet`).
2. Vue Router mount `Posts.vue`.
3. `Posts.vue` (Composition API) — trong `onMounted()` gọi `postsAPI.getAll()` từ `src/services/api.js`.
4. `postsAPI.getAll()` gọi `apiCall('/posts')` -> `fetch` tới backend `GET /api/posts`.
5. Backend `routes/posts.js` xử lý, model `Post` truy vấn DB, trả JSON `{ data: [...] }`.
6. `Posts.vue` nhận `response.data` rồi map dữ liệu (hàm nội bộ `pickImage(post)` để chọn ảnh, tính `day`/`month`) và gán `posts.value`.
7. `Posts.vue` truyền `posts`, `loading`, `error` xuống `PostsList` (`src/components/Posts/PostsList.vue`).
8. `PostsList` render `PostCard` (`src/components/Posts/PostCard.vue`) cho mỗi `post`.
9. `PostCard` hiển thị metadata và dùng `router-link` tới `/bai-viet/${post.slug}`; nếu ảnh lỗi thì `onImageError` gọi `pickFallbackImage(post)` để thay ảnh.

## Ví dụ cụ thể: Chi tiết bài viết (Post Detail)
1. Người dùng click vào một `PostCard` hoặc truy cập route `/bai-viet/:slug`.
2. Vue Router mount `src/pages/PostDetail.vue`.
3. `PostDetail.vue` trong `onMounted()` lấy `const slug = route.params.slug` (sử dụng `useRoute()`), sau đó gọi `postsAPI.getBySlug(slug)`.
4. `postsAPI.getBySlug(slug)` gọi `apiCall(`/posts/${slug}`)` -> backend `GET /api/posts/:slug` -> trả `{ data: post }`.
5. `PostDetail.vue` gán `post.value = response.data` và truyền xuống `PostDetailContent.vue` (`src/components/PostDetail/PostDetailContent.vue`) để render title, image, content.

## Ví dụ: Trang Dự Án (Projects)
1. `PersonalProjects.vue` và một số trang khác như `Skills.vue` gọi `projectsAPI.getAll()` trong `onMounted()`.
2. `projectsAPI.getAll()` -> `apiCall('/projects')` -> backend `GET /api/projects` -> trả `{ data: [...] }`.
3. Page component xử lý dữ liệu (map trường, merge với `defaultProjects`) rồi truyền `projects` xuống `ProjectList` (`src/components/Projects/ProjectList.vue`).
4. `ProjectList` render `ProjectsCard.vue` cho từng project.

## Ví dụ: Form Liên Hệ (Contact)
1. `ContactPage.vue` hiển thị `ContactInfo` và `ContactForm`.
2. `ContactForm.vue` có hàm `handleSubmit()` (định nghĩa trong component) thực hiện validate và gọi `contactsAPI.create(formData)`.
3. `contactsAPI.create()` gọi `apiCall('/contacts', { method: 'POST', body: JSON.stringify(data) })` -> backend `POST /api/contacts` validate & lưu -> trả `{ success: true }` hoặc lỗi.
4. `handleSubmit()` xử lý response: set `submitted`, reset form, hiển thị message hoặc `error`.

## Ví dụ: Home (Latest Posts section)
- `Home.vue` không fetch trực tiếp nhưng kết hợp `LatestPostsSection.vue`.
- `LatestPostsSection.vue` có `onMounted()` gọi `postsAPI.getAll()` và gán `latestPosts` (slice 3 bài) rồi render `PostCard`.

## Ví dụ: About
- `AboutPage.vue` là nội dung tĩnh; không có gọi API. Dữ liệu được giữ trong component (ví dụ `hero`, `tags`, `introText`, `highlights`).

## Hàm / Hook đáng chú ý (tên chính xác)
- `onMounted()` — lifecycle hook dùng để gọi API trong pages/components.
- `postsAPI.getAll()` — `src/services/api.js` — gọi `apiCall('/posts')`.
- `postsAPI.getBySlug(slug)` — `src/services/api.js` — gọi `apiCall(`/posts/${slug}`)`.
- `projectsAPI.getAll()` — `src/services/api.js` — gọi `apiCall('/projects')`.
- `contactsAPI.create(data)` — `src/services/api.js` — gọi `apiCall('/contacts', { method: 'POST', body: JSON.stringify(data) })`.
- `Posts.vue` — hàm nội bộ `pickImage(post)` dùng để chọn ảnh fallback.
- `PostCard.vue` — hàm `onImageError` và `pickFallbackImage(post)` để xử lý ảnh lỗi.
- `ContactForm.vue` — hàm `handleSubmit()` xử lý validate + gọi `contactsAPI.create()`.

## Tóm tắt call chain chung (pattern)
1. Route -> mount Page component (`src/pages/*.vue`).
2. Trong `onMounted()` (hoặc function gọi từ đó) -> gọi `src/services/api.js` (ví dụ `postsAPI.getAll()`).
3. `src/services/api.js` thực hiện `apiCall()` -> `fetch()` đến backend endpoint (`/api/...`).
4. Backend route xử lý -> model (DB) -> trả JSON.
5. Page nhận response -> map/format dữ liệu (ví dụ `pickImage`, map ngày, merge default projects) -> gán `ref`/`reactive`.
6. Template truyền props xuống child components -> child render UI; event (submit/click) được emit hoặc router-link điều hướng tới trang khác.

---

## Kết luận ngắn
- Backend: request -> router -> model -> DB -> response JSON.
- Frontend: route -> page component -> `services/api.js` -> backend -> nhận JSON -> gán state -> template tự động render dựa trên reactive state.

Nếu bạn muốn, tôi có thể mở rộng file này với:
- Sơ đồ tuần tự (sequence) cụ thể cho từng luồng
- Đoạn code ví dụ trích từ các file thực tế (`server.js`, `posts.js`, `api.js`, `Posts.vue`)
- Hướng dẫn debug step-by-step kèm lệnh `curl` và ví dụ response
