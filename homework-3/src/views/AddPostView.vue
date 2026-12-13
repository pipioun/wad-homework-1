<script setup>
import { ref } from 'vue'

const body = ref('') // creates a place to hold the post text
</script>

<template>
  <main class="login-main">
    <section class="page-intro">
      <h1>Add Post</h1>
    </section>

    <form class="login-form" @submit.prevent="addPost">
      <div class="form-row">
        <label for="post-body">Post body</label>
        <textarea id="post-body" v-model="body" rows="6" required></textarea>
      </div>

      <button class="button button-primary" type="submit">Add Post</button>
      <RouterLink to="/">Cancel</RouterLink>
    </form>
  </main>
</template>