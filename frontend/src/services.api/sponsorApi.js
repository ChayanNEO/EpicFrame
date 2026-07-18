import axiosClient from "./axiosClient";

export const createSponsor = (data) => axiosClient.post("/sponsors", data);

export const getSponsorsForEvent = (eventId) =>
  axiosClient.get("/sponsors", { params: { event: eventId } });

export const getMySponsorships = () =>
  axiosClient.get("/sponsors", { params: { mine: true } });

export const updateSponsor = (id, data) => axiosClient.put(`/sponsors/${id}`, data);

export const deleteSponsor = (id) => axiosClient.delete(`/sponsors/${id}`);
