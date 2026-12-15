<template>
  <main class="login-main">
    <section class="page-intro">
      <h1>Login</h1>
    </section>
    <form class="login-form" @submit.prevent="LogIn">
      <div class="form-row">
        <label for="email">Email</label>
        <input id="email" v-model.trim="email" type="email" autocomplete="email" required />
      </div>
      <div class="form-row">
        <label for="password">Password</label>
        <input
          id="password"
          v-model="password"
          type="password"
          autocomplete="current-password"
          required
        />
      </div>
      <p v-if="errorMessage" role="alert">{{ errorMessage }}</p>
      <button class="button button-primary" type="submit" :disabled="isLoggingIn">Login</button>
      <button
        class="button button-primary"
        type="button"
        @click="$router.push('/signup')"
      >
        Sign Up
      </button>
    </form>
  </main>
</template>

<script>
export default {
  name: "LogIn",

  data: function () {
    return {
      email: "",
      password: "",
      errorMessage: this.$route.query.offline
        ? "Cannot verify your session. Check the server connection and try again."
        : "",
      isLoggingIn: false,
    };
  },
  methods: {
    LogIn() {
      this.errorMessage = "";
      this.isLoggingIn = true;
      const data = {
        email: this.email,
        password: this.password,
      };
      return fetch("http://localhost:3000/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(data),
      })
        .then((response) => {
          if (response.ok) {
            return this.$router.push("/");
          }
          this.errorMessage = response.status === 401
            ? "Invalid email or password."
            : "Login failed. Please try again.";
        })
        .catch(() => {
          this.errorMessage = "Could not reach the server. Please try again.";
        })
        .finally(() => {
          this.isLoggingIn = false;
        });
    },
  },
};
</script>
