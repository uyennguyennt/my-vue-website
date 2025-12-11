import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import 'bootstrap/dist/css/bootstrap.min.css'
import App from './App.vue'

import Home from './pages/Home.vue'
import AboutPage from './pages/AboutPage.vue'
import Skills from './pages/Skills.vue'
import PersonalProjects from './pages/PersonalProjects.vue'
import ContactPage from './pages/ContactPage.vue'
import Posts from './pages/Posts.vue'
import PostDetail from './pages/PostDetail.vue'

const routes: Array<RouteRecordRaw> = [
  { path: '/', name: 'Home', component: Home },
  { path: '/about', name: 'About', component: AboutPage },
  { path: '/skills', name: 'Skills', component: Skills },
  { path: '/du-an-ca-nhan', name: 'PersonalProjects', component: PersonalProjects },
  { path: '/bai-viet', name: 'Posts', component: Posts },
  { path: '/bai-viet/:slug', name: 'PostDetail', component: PostDetail },
  { path: '/contact', name: 'Contact', component: ContactPage },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

const app = createApp(App)
app.use(router)
app.mount('#app')
