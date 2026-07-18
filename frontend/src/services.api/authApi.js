import axiosClient from "./axiosClient";

export const registerUser = (data) => axiosClient.post("/users", data);

export const loginUser = (data) => axiosClient.post("/users/login", data);
