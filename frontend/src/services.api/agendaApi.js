import axiosClient from "./axiosClient";

export const createAgendaItem = (data) => axiosClient.post("/agenda", data);

export const getAgendaForEvent = (eventId) =>
  axiosClient.get("/agenda", { params: { event: eventId } });

export const updateAgendaItem = (id, data) => axiosClient.put(`/agenda/${id}`, data);

export const deleteAgendaItem = (id) => axiosClient.delete(`/agenda/${id}`);
