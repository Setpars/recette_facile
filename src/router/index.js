import BlogArticle from '@/views/BlogArticle.vue'
import BlogArticlesId from '@/views/BlogArticlesId.vue'
import BlogContact from '@/views/BlogContact.vue'
import BlogHome from '@/views/BlogHome.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {path: '/',component :BlogHome},
    {path: '/blog',component :BlogArticle},
    {path: '/article/:id',component :BlogArticlesId,props:true},
    {path: '/contact',component :BlogContact},
    {path: '/favorie',component :BlogArticle},
  ],
})

export default router
