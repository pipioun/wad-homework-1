<template>
  <RouterLink class="post" :to="{ name: 'post', params: { id: post.id } }">
    <time :datetime="post.date">{{ formattedDate }}</time>
    <p>{{ post.body }}</p>
  </RouterLink>
</template>

<script>
export default {
  computed: {
    formattedDate() {
      return new Date(this.post.date).toLocaleDateString('en-US', { dateStyle: 'medium' })
    },
  },
  props: {
    post: { type: Object, required: true },
  },
}
</script>
