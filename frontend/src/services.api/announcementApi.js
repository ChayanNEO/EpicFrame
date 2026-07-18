import axiosClient from "./axiosClient";

export const createAnnouncement = (data) => axiosClient.post("/announcements", data);

export const getAnnouncementsForEvent = (eventId) =>
  axiosClient.get("/announcements", { params: { event: eventId } });

export const updateAnnouncement = (id, data) => axiosClient.put(`/announcements/${id}`, data);

export const deleteAnnouncement = (id) => axiosClient.delete(`/announcements/${id}`);
