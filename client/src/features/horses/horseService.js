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

const getHorses = async (filters = {}) => {
  const params = new URLSearchParams();

  Object.keys(filters).forEach((key) => {
    if (filters[key]) {
      params.append(key, filters[key]);
    }
  });

  const response = await API.get(`/horses?${params.toString()}`);
  return response.data;
};

const createHorse = async (horseData) => {
  const response = await API.post("/horses", horseData, getAuthConfig());
  return response.data;
};

const deleteHorse = async (id) => {
  const response = await API.delete(`/horses/${id}`, getAuthConfig());
  return response.data;
};

const horseService = {
  getHorses,
  createHorse,
  deleteHorse,
};

export default horseService;