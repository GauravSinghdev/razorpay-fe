import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: "https://otpauth.onrender.com/api",
  withCredentials: true,
});