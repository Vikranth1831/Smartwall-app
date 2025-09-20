import axios from "axios";

const API_BASE = process.env.REACT_APP_API_BASE_URL;

export const registerUser = async (userData) => {
  const response = await axios.post(`${API_BASE}/users/register`, userData);
  return response.data;
};

export const loginUser = async (credentials) => {
  const response = await axios.post(`${API_BASE}/users/login`, credentials);
  return response.data;
};
