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

const createOrder = async (orderData) => {
  const response = await API.post("/orders", orderData, getAuthConfig());
  return response.data;
};

const getMyOrders = async () => {
  const response = await API.get("/orders/my-orders", getAuthConfig());
  return response.data;
};

const getAllOrders = async () => {
  const response = await API.get("/orders", getAuthConfig());
  return response.data;
};

const orderService = {
  createOrder,
  getMyOrders,
  getAllOrders,
};

export default orderService;