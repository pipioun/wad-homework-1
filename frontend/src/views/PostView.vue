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

<script>
export default {
  data() {
    return {
      body: '',
      isLoading: true,
      errorMessage: '',
      isSaving: false,
      saveError: '',
    }
  },

  methods: {
    loadPost() {
      return fetch(`http://localhost:3000/api/posts/${this.$route.params.id}`, {
        credentials: 'include',
      })
        .then((response) => {
          if (!response.ok) {
            this.errorMessage = 'Could not load this post.'
            return
          }

          return response.json().then((post) => {
            this.body = post.body
          })
        })
        .catch(() => {
          this.errorMessage = 'Could not load this post. Please try again.'
        })
        .finally(() => {
          this.isLoading = false
        })
    },

    updatePost() {
      const postBody = this.body.trim()
      this.saveError = ''

      if (!postBody) {
        this.saveError = 'Enter some text for your post.'
        return
      }

      this.isSaving = true

      return fetch(`http://localhost:3000/api/posts/${this.$route.params.id}`, {
        credentials: 'include',
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ body: postBody }),
      })
        .then((response) => {
          if (!response.ok) {
            this.saveError = 'Could not update this post. Please try again.'
            return
          }

          return this.$router.push({ name: 'home' })
        })
        .catch(() => {
          this.saveError = 'Could not reach the server. Please try again.'
        })
        .finally(() => {
          this.isSaving = false
        })
    },

    deletePost() {
      this.saveError = ''
      this.isSaving = true

      return fetch(`http://localhost:3000/api/posts/${this.$route.params.id}`, {
        credentials: 'include',
        method: 'DELETE',
      })
        .then((response) => {
          if (!response.ok) {
            this.saveError = 'Could not delete this post. Please try again.'
            return
          }

          return this.$router.push({ name: 'home' })
        })
        .catch(() => {
          this.saveError = 'Could not reach the server. Please try again.'
        })
        .finally(() => {
          this.isSaving = false
        })
    },
  },

  mounted() {
    this.loadPost()
  },
}
</script>
