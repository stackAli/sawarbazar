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

const getTrainers = async (filters = {}) => {
  const params = new URLSearchParams();

  Object.keys(filters).forEach((key) => {
    if (filters[key]) {
      params.append(key, filters[key]);
    }
  });

  const response = await API.get(`/trainers?${params.toString()}`);
  return response.data;
};

const createTrainer = async (trainerData) => {
  const response = await API.post("/trainers", trainerData, getAuthConfig());
  return response.data;
};

const deleteTrainer = async (id) => {
  const response = await API.delete(`/trainers/${id}`, getAuthConfig());
  return response.data;
};

const trainerService = {
  getTrainers,
  createTrainer,
  deleteTrainer,
};

export default trainerService;