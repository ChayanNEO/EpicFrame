import axiosClient from "./axiosClient";

export const createRegistration = (data) => axiosClient.post("/registrations", data);

export const getRegistrationsForEvent = (eventId) =>
  axiosClient.get("/registrations", { params: { event: eventId } });

export const getMyRegistrations = () =>
  axiosClient.get("/registrations", { params: { mine: true } });

export const updateRegistration = (id, data) => axiosClient.put(`/registrations/${id}`, data);

export const deleteRegistration = (id) => axiosClient.delete(`/registrations/${id}`);
