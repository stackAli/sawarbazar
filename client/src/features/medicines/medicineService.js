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

const getMedicines = async (filters = {}) => {
  const params = new URLSearchParams();

  Object.keys(filters).forEach((key) => {
    if (filters[key]) {
      params.append(key, filters[key]);
    }
  });

  const response = await API.get(`/medicines?${params.toString()}`);
  return response.data;
};

const createMedicine = async (medicineData) => {
  const response = await API.post(
    "/medicines",
    medicineData,
    getAuthConfig()
  );

  return response.data;
};

const deleteMedicine = async (id) => {
  const response = await API.delete(`/medicines/${id}`, getAuthConfig());
  return response.data;
};

const medicineService = {
  getMedicines,
  createMedicine,
  deleteMedicine,
};

export default medicineService;