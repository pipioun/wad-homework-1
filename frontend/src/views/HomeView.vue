<script setup>
import { ref } from 'vue'
import PostCard from '../components/PostCard.vue'

const posts = ref([])
</script>

<template>
  <main class="feed">
    <h1>Posts</h1>
    <p v-if="!posts.length">No posts yet.</p>
    <section v-else class="posts" aria-label="Posts">
      <PostCard v-for="post in posts" :key="post.id" :post="post" />
    </section>
    <RouterLink class="button button-primary" to="/posts/new">Add Post</RouterLink>
  </main>
</template>
