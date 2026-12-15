export default {
  async authenticated() {
    const response = await fetch("http://localhost:3000/auth/authenticate", {
      credentials: "include",
    });
    if (response.status === 401) return false;
    if (!response.ok) throw new Error("Session check failed");

    const data = await response.json();
    return data.authenticated === true;
  },
};
