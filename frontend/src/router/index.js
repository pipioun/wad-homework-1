import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import LoginView from '../views/LoginView.vue'
import SignupView from '../views/SignupView.vue'
import AddPostView from '../views/AddPostView.vue'
import PostView from '../views/PostView.vue'

import auth from '../auth.js'
import ContactView from '../views/ContactView.vue'

function requireLogin() {
  return auth.authenticated()
    .then((loggedIn) => loggedIn ? true : '/login')
    .catch(() => '/login?offline=1')
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      beforeEnter: requireLogin,
    },
    {
      path: '/contacts',
      component: ContactView,
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView,
    },
    {
      path: '/signup',
      name: 'signup',
      component: SignupView,
    },
    {
      path: '/posts/new',
      name: 'add-post',
      component: AddPostView,
      beforeEnter: requireLogin,
    },
    {
      path: '/posts/:id',
      name: 'post',
      component: PostView,
      beforeEnter: requireLogin,
    },
  ],
})

export default router
