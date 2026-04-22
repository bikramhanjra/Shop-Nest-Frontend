import axios from "axios";

const apiInstance = axios.create({
  baseURL: "http://localhost:3000/api/v1",
  headers: {
    "Content-Type": "application/json",
  },
});

apiInstance.interceptors.request.use(
  function (config) {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  function (error) {
    console.log("this is error", error);
    return Promise.reject(error);
  }
);

apiInstance.interceptors.response.use(
  function (response) {
    return response;
  },
  function (error) {
    console.log("this is an error ", error);
    return Promise.reject(error.response.data);
  }
);

export default apiInstance;
