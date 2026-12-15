<script setup>
defineProps({ post: { type: Object, required: true } })
</script>

<template>
  <RouterLink class="post" :to="{ name: 'post', params: { id: post.id } }">
    <time :datetime="post.date">{{ post.date }}</time>
    <p>{{ post.body }}</p>
  </RouterLink>
</template>
