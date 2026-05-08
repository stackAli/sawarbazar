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

const getVets = async (filters = {}) => {
  const params = new URLSearchParams();

  Object.keys(filters).forEach((key) => {
    if (filters[key]) {
      params.append(key, filters[key]);
    }
  });

  const response = await API.get(`/vets?${params.toString()}`);
  return response.data;
};

const createVet = async (vetData) => {
  const response = await API.post("/vets", vetData, getAuthConfig());
  return response.data;
};

const deleteVet = async (id) => {
  const response = await API.delete(`/vets/${id}`, getAuthConfig());
  return response.data;
};

const vetService = {
  getVets,
  createVet,
  deleteVet,
};

export default vetService;