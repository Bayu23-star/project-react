import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000"
});

// Get all users
export const getUsers = async () => {
  const res = await api.get("/users");
  return res.data;
};

// Get user by ID
export const getUserById = async (id) => {
  const res = await api.get(`/users/${id}`);
  return res.data;
};

// Create user
export const createUser = async (data) => {
  const res = await api.post("/users", data);
  return res.data;
};

// Update user
export const updateUser = async (id, data) => {
  const res = await api.put(`/users/${id}`, data);
  return res.data;
};

// Delete user
export const deleteUser = async (id) => {
  await api.delete(`/users/${id}`);
};

export default api;
