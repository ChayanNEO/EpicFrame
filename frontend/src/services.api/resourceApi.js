import axiosClient from "./axiosClient";

export const createResource = (data) => axiosClient.post("/resources", data);

export const getResourcesForEvent = (eventId) =>
  axiosClient.get("/resources", { params: { event: eventId } });

export const updateResource = (id, data) => axiosClient.put(`/resources/${id}`, data);

export const deleteResource = (id) => axiosClient.delete(`/resources/${id}`);
