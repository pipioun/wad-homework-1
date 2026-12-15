<template>
  <main class="login-main">
    <section class="page-intro">
      <h1>Sign Up</h1>
    </section>
    <form class="login-form" @submit.prevent="SignUp">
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
          autocomplete="new-password"
          required
        />
      </div>
      <p v-if="errorMessage" role="alert">{{ errorMessage }}</p>
      <button class="button button-primary" type="submit" :disabled="isSigningUp">
        Sign Up
      </button>
      <RouterLink to="/login">Back to login</RouterLink>
    </form>
  </main>
</template>

<script>
export default {
  name: "SignUp",

  data: function () {
    return {
      email: "",
      password: "",
      errorMessage: "",
      isSigningUp: false,
    };
  },
  methods: {
    SignUp() {
      this.errorMessage = "";
      this.isSigningUp = true;
      const data = {
        email: this.email,
        password: this.password,
      };

      return fetch("http://localhost:3000/auth/signup", {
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
          this.errorMessage = response.status === 409
            ? "This email is already registered. Please log in."
            : "Registration failed. Please try again.";
        })
        .catch(() => {
          this.errorMessage = "Could not reach the server. Please try again.";
        })
        .finally(() => {
          this.isSigningUp = false;
        });
    },
  },
};
</script>
