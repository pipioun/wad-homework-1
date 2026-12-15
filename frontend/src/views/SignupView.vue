<template>
  <main class="login-main">
    <section class="page-intro">
      <h1>Sign Up</h1>
    </section>
    <form class="login-form" @submit.prevent>
      <div class="form-row">
        <label for="email">Email</label>
        <input id="email" type="email" autocomplete="email" required />
      </div>
      <div class="form-row">
        <label for="password">Password</label>
        <input id="password" type="password" autocomplete="new-password" required />
      </div>
      <button class="button button-primary" type="submit" disabled>Sign Up</button>
      <p>Registration is not available yet.</p>
    </form>
  </main>
</template>
