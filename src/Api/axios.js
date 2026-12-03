import axios from "axios"
const axiosInstance = axios.create({
  // baseURL: "http://127.0.0.1:5001/clone-4462c/us-central1/api",
  baseURL: "https://amazon-api-deploy-dg5z.onrender.com/",
});
export {axiosInstance};