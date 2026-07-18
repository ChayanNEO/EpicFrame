import axiosClient from "./axiosClient";

export const createVenue = (data) => axiosClient.post("/venues", data);

export const getVenues = (params) => axiosClient.get("/venues", { params });

export const getVenueById = (id) => axiosClient.get(`/venues/${id}`);

export const updateVenue = (id, data) => axiosClient.put(`/venues/${id}`, data);

export const deleteVenue = (id) => axiosClient.delete(`/venues/${id}`);
