// Import Axios library
import axios from "axios";

import {
  ADD_USER_URL,
  BASE_URL,
  // ADD_USER_URL,
  // BASE_URL,
  DELETE_USER_URL,
  EDIT_USER_URL,
  GET_ALL_PAYMENTS_URL,
} from "../constants";

// POST request example
export const addPayment = async (data) => {
  try {
    const response = await axios.post(`${BASE_URL}${ADD_USER_URL}`, data);
    return response.data;
  } catch (error) {
    handleErrors(error);
  }
};

// PUT request example
export const updatePayment = async (data) => {
  try {
    const response = await axios.put(`${BASE_URL}/${EDIT_USER_URL}`, data);
    return response.data;
  } catch (error) {
    handleErrors(error);
  }
};

// GET request example
export const getAllPayments = async () => {
  try {
    const response = await axios.get(`${BASE_URL}${GET_ALL_PAYMENTS_URL}`);
    console.log("getAllPayments API response", response);
    return response;
  } catch (error) {
    handleErrors(error);
  }
};

// GET request example to fetch user by ID
export const getPaymentById = async (userId) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/${GET_ALL_PAYMENTS_URL}/${userId}`
    );
    return response.data;
  } catch (error) {
    handleErrors(error);
  }
};

// DELETE request example
export const deletePayment = async (endpoint) => {
  try {
    const response = await axios.delete(`${BASE_URL}/${DELETE_USER_URL}`);
    return response.data;
  } catch (error) {
    handleErrors(error);
  }
};

// Function to handle errors (optional)
const handleErrors = (error) => {
  console.error("API Error:", error);
  throw error; // Throw error to handle it wherever the service function is called
};
