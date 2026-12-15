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

<script>
export default {
  data() {
    return {
      body: '',
      errorMessage: '',
      isSaving: false,
    }
  },

  methods: {
    addPost() {
      const postBody = this.body.trim()
      this.errorMessage = ''

      if (!postBody) {
        this.errorMessage = 'Enter some text for your post.'
        return
      }

      this.isSaving = true

      return fetch('http://localhost:3000/api/posts', {
        credentials: 'include',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ body: postBody }),
      })
        .then((response) => {
          if (!response.ok) {
            this.errorMessage = 'Could not save your post. Please try again.'
            return
          }

          return this.$router.push({ name: 'home' })
        })
        .catch(() => {
          this.errorMessage = 'Could not reach the server. Please try again.'
        })
        .finally(() => {
          this.isSaving = false
        })
    },
  },
}
</script>
