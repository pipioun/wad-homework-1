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
    async loadPost() {
      try {
        const response = await fetch(`http://localhost:3000/api/posts/${this.$route.params.id}`, {
          credentials: 'include',
        })

        if (!response.ok) {
          this.errorMessage = 'Could not load this post.'
          return
        }

        const post = await response.json()
        this.body = post.body
      } catch {
        this.errorMessage = 'Could not load this post. Please try again.'
      } finally {
        this.isLoading = false
      }
    },

    async updatePost() {
      const postBody = this.body.trim()
      this.saveError = ''

      if (!postBody) {
        this.saveError = 'Enter some text for your post.'
        return
      }

      this.isSaving = true

      try {
        const response = await fetch(`http://localhost:3000/api/posts/${this.$route.params.id}`, {
          credentials: 'include',
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ body: postBody }),
        })

        if (!response.ok) {
          this.saveError = 'Could not update this post. Please try again.'
          return
        }

        await this.$router.push({ name: 'home' })
      } catch {
        this.saveError = 'Could not reach the server. Please try again.'
      } finally {
        this.isSaving = false
      }
    },

    async deletePost() {
      this.saveError = ''
      this.isSaving = true

      try {
        const response = await fetch(`http://localhost:3000/api/posts/${this.$route.params.id}`, {
          credentials: 'include',
          method: 'DELETE',
        })

        if (!response.ok) {
          this.saveError = 'Could not delete this post. Please try again.'
          return
        }

        await this.$router.push({ name: 'home' })
      } catch {
        this.saveError = 'Could not reach the server. Please try again.'
      } finally {
        this.isSaving = false
      }
    },
  },

  mounted() {
    this.loadPost()
  },
}
</script>
