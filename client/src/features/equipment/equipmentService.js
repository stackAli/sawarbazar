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

const getEquipment = async (filters = {}) => {
  const params = new URLSearchParams();

  Object.keys(filters).forEach((key) => {
    if (filters[key]) {
      params.append(key, filters[key]);
    }
  });

  const response = await API.get(`/equipment?${params.toString()}`);
  return response.data;
};

const createEquipment = async (equipmentData) => {
  const response = await API.post(
    "/equipment",
    equipmentData,
    getAuthConfig()
  );

  return response.data;
};

const deleteEquipment = async (id) => {
  const response = await API.delete(`/equipment/${id}`, getAuthConfig());
  return response.data;
};

const equipmentService = {
  getEquipment,
  createEquipment,
  deleteEquipment,
};

export default equipmentService;