import API from "../../api/axiosConfig";

const getAuthConfig = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user || !user.token) {
    return {};
  }

  return {
    headers: {
      Authorization: `Bearer ${user.token}`,
    },
  };
};

const getProfile = async () => {
  const response = await API.get("/users/profile", getAuthConfig());
  return response.data;
};

const updateProfile = async (profileData) => {
  const response = await API.put(
    "/users/profile",
    profileData,
    getAuthConfig()
  );

  if (response.data) {
    localStorage.setItem("user", JSON.stringify(response.data));
  }

  return response.data;
};

const userService = {
  getProfile,
  updateProfile,
};

export default userService;