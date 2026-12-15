<template>
  <main class="feed" aria-label="Posts">
    <div class="feed-heading">
      <h1>Posts</h1>
      <button class="button button-secondary" @click="logout" :disabled="busy">Logout</button>
    </div>

    <p v-if="error" role="alert">{{ error }}</p>
    <p v-if="loading" role="status">Loading posts…</p>
    <button v-else-if="loadFailed" class="button button-primary" @click="fetchPosts">Try again</button>
    <p v-else-if="!posts.length" role="status">No posts yet.</p>
    <section v-else class="posts" aria-label="All posts">
      <PostCard v-for="post in posts" :key="post.id" :post="post" />
    </section>

    <div class="feed-actions">
      <RouterLink class="button button-primary" to="/posts/new">Add Post</RouterLink>
      <button class="button button-primary" @click="deleteAllPosts" :disabled="busy || !posts.length">
        Delete All
      </button>
    </div>
  </main>
</template>

<script>
import PostCard from "../components/PostCard.vue";

export default {
  name: "AllPosts",
  components: { PostCard },

  data() {
    return {
      posts: [],
      loading: true,
      loadFailed: false,
      busy: false,
      error: "",
    };
  },

  methods: {
    fetchPosts() {
      this.loading = true;
      this.error = "";
      this.loadFailed = false;
      return fetch("http://localhost:3000/api/posts", {
        credentials: "include",
      })
        .then((response) => {
          if (response.status === 401) return this.$router.replace("/login");
          if (!response.ok) throw new Error();

          return response.json().then((posts) => {
            this.posts = posts.sort((a, b) => new Date(b.date) - new Date(a.date));
          })
        })
        .catch(() => {
          this.loadFailed = true;
          this.error = "Could not load posts. Please try again.";
        })
        .finally(() => {
          this.loading = false;
        });
    },

    deleteAllPosts() {
      if (!window.confirm("Delete all posts? This cannot be undone.")) return;

      this.busy = true;
      this.error = "";
      return fetch("http://localhost:3000/api/posts", {
        method: "DELETE",
        credentials: "include",
      })
        .then((response) => {
          if (response.status === 401) return this.$router.replace("/login");
          if (!response.ok) throw new Error();
          this.posts = [];
        })
        .catch(() => {
          this.error = "Could not delete the posts. Please try again.";
        })
        .finally(() => {
          this.busy = false;
        });
    },

    logout() {
      this.busy = true;
      return fetch("http://localhost:3000/auth/logout", {
        credentials: "include",
      })
        .then((response) => {
          if (!response.ok && response.status !== 401) throw new Error();
          return this.$router.replace("/login");
        })
        .catch(() => {
          this.error = "Could not log out. Please try again.";
        })
        .finally(() => {
          this.busy = false;
        });
    },
  },

  mounted() {
    this.fetchPosts();
  },
};
</script>
