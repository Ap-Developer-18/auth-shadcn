import axios from "axios";

export const apiClient = axios.create({
  baseURL: "https://fakestoreapi.com", // your API base URL
  headers: {
    "Content-Type": "application/json",
  },
});
