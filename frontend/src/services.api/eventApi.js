import axiosClient from "./axiosClient";

export const createEvent = (data) => axiosClient.post("/events", data);

export const getEvents = (params) => axiosClient.get("/events", { params });

export const getMyEvents = () =>
  axiosClient.get("/events", { params: { mine: true } });

export const getEventById = (id) => axiosClient.get(`/events/${id}`);

export const updateEvent = (id, data) => axiosClient.put(`/events/${id}`, data);

export const deleteEvent = (id) => axiosClient.delete(`/events/${id}`);

export const assignVenue = (id, venueId) =>
  axiosClient.put(`/events/${id}/venue`, { venueId });
