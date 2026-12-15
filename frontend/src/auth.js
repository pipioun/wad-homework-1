export default {
  authenticated() {
    return fetch("http://localhost:3000/auth/authenticate", {
      credentials: "include",
    }).then((response) => {
      if (response.status === 401) return false;
      if (!response.ok) throw new Error("Session check failed");

      return response.json().then((data) => data.authenticated === true);
    });
  },
};
