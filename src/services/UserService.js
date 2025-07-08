// Import Axios library
import axios from "axios";

import {
  ADD_USER_URL,
  BASE_URL,
  // ADD_USER_URL,
  // BASE_URL,
  DELETE_USER_URL,
  EDIT_USER_URL,
  VIEW_USER_URL,
} from "../constants";

// Base URL of your backend API
// const BASE_URL = 'https://api.example.com';

// Function to handle errors (optional)
const handleErrors = (error) => {
  console.error("API Error:", error);
  throw error; // Throw error to handle it wherever the service function is called
};

// POST request example
export const addUser = async (data) => {
  try {
    const response = await axios.post(`${BASE_URL}${ADD_USER_URL}`, data);
    return response.data;
  } catch (error) {
    handleErrors(error);
  }
};

// PUT request example
export const updateUser = async (data) => {
  try {
    const response = await axios.put(`${BASE_URL}/${EDIT_USER_URL}`, data);
    return response.data;
  } catch (error) {
    handleErrors(error);
  }
};

// GET request example
export const getAllUsers = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/${VIEW_USER_URL}`);
    return response.data;
  } catch (error) {
    handleErrors(error);
  }
};

// GET request example to fetch user by ID
export const getUserById = async (userId) => {
  try {
    const response = await axios.get(`${BASE_URL}/${VIEW_USER_URL}/${userId}`);
    return response.data;
  } catch (error) {
    handleErrors(error);
  }
};

// DELETE request example
export const deleteUser = async (endpoint) => {
  try {
    const response = await axios.delete(`${BASE_URL}/${DELETE_USER_URL}`);
    return response.data;
  } catch (error) {
    handleErrors(error);
  }
};
