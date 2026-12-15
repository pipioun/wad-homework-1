<script setup>
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const body = ref('')
const isLoading = ref(true)
const errorMessage = ref('')

const router = useRouter()
const isSaving = ref(false)
const saveError = ref('')

async function loadPost() {
  try {
    const response = await fetch(`http://localhost:3000/api/posts/${route.params.id}`, {
      credentials: 'include',
    })

    if (!response.ok) {
      errorMessage.value = 'Could not load this post.'
      return
    }

    const post = await response.json()
    body.value = post.body
  } catch {
    errorMessage.value = 'Could not load this post. Please try again.'
  } finally {
    isLoading.value = false
  }
}

async function updatePost() {
  const postBody = body.value.trim()
  saveError.value = ''

  if (!postBody) {
    saveError.value = 'Enter some text for your post.'
    return
  }

  isSaving.value = true

  try {
    const response = await fetch(`http://localhost:3000/api/posts/${route.params.id}`, {
      credentials: 'include',
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ body: postBody }),
    })

    if (!response.ok) {
      saveError.value = 'Could not update this post. Please try again.'
      return
    }

    await router.push({ name: 'home' })
  } catch {
    saveError.value = 'Could not reach the server. Please try again.'
  } finally {
    isSaving.value = false
  }
}

async function deletePost() {
  saveError.value = ''
  isSaving.value = true

  try {
    const response = await fetch(`http://localhost:3000/api/posts/${route.params.id}`, {
      credentials: 'include',
      method: 'DELETE',
    })

    if (!response.ok) {
      saveError.value = 'Could not delete this post. Please try again.'
      return
    }

    await router.push({ name: 'home' })
  } catch {
    saveError.value = 'Could not reach the server. Please try again.'
  } finally {
    isSaving.value = false
  }
}

onMounted(loadPost)
</script>

<template>
  <main class="login-main">
    <section class="page-intro">
      <h1>Edit Post</h1>
    </section>

    <section class="login-form">
      <p v-if="isLoading">Loading post…</p>
      <p v-else-if="errorMessage" role="alert">{{ errorMessage }}</p>

      <form v-else @submit.prevent="updatePost">
        <div class="form-row">
          <label for="post-body">Post body</label>
          <textarea
            id="post-body"
            v-model="body"
            rows="6"
            required
            :disabled="isSaving"
          ></textarea>
        </div>

        <p v-if="saveError" role="alert">{{ saveError }}</p>

        <div class="post-form-actions">
          <button class="button button-primary" type="submit" :disabled="isSaving">
            Update
          </button>

          <button
            class="button button-secondary"
            type="button"
            :disabled="isSaving"
            @click="deletePost"
          >
            Delete
          </button>
        </div>
      </form>

      <RouterLink to="/">Back to Home</RouterLink>
    </section>
  </main>
</template>
