<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const body = ref('')
const errorMessage = ref('')
const isSaving = ref(false)

async function addPost() {
  const postBody = body.value.trim()
  errorMessage.value = ''

  if (!postBody) {
    errorMessage.value = 'Enter some text for your post.'
    return
  }

  isSaving.value = true

  try {
    const response = await fetch('http://localhost:3000/api/posts', {
      credentials: 'include',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ body: postBody }),
    })

    if (!response.ok) {
      errorMessage.value = 'Could not save your post. Please try again.'
      return
    }

    await router.push({ name: 'home' })
  } catch {
    errorMessage.value = 'Could not reach the server. Please try again.'
  } finally {
    isSaving.value = false
  }
}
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

      <p v-if="errorMessage" role="alert">{{ errorMessage }}</p>
      <button class="button button-primary" type="submit" :disabled="isSaving">
        Add Post
      </button>
      <RouterLink to="/">Cancel</RouterLink>
    </form>
  </main>
</template>
