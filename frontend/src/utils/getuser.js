export const getStoredUser = () => {
  return {
    username: localStorage.getItem("username"),
    email: localStorage.getItem("email"),
  };
};
