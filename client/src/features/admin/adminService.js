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

const getAdminStats = async () => {
  const response = await API.get("/admin/stats", getAuthConfig());
  return response.data;
};

const adminService = {
  getAdminStats,
};

export default adminService;