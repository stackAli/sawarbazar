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

const getSupplies = async (filters = {}) => {
  const params = new URLSearchParams();

  Object.keys(filters).forEach((key) => {
    if (filters[key]) {
      params.append(key, filters[key]);
    }
  });

  const response = await API.get(`/supplies?${params.toString()}`);
  return response.data;
};

const createSupply = async (supplyData) => {
  const response = await API.post("/supplies", supplyData, getAuthConfig());
  return response.data;
};

const deleteSupply = async (id) => {
  const response = await API.delete(`/supplies/${id}`, getAuthConfig());
  return response.data;
};

const supplyService = {
  getSupplies,
  createSupply,
  deleteSupply,
};

export default supplyService;