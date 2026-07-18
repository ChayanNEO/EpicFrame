import axiosClient from "./axiosClient";

export const sendMessage = (data) => axiosClient.post("/messages", data);

export const getInbox = () => axiosClient.get("/messages/inbox");

export const getThread = (withUserId) =>
  axiosClient.get("/messages/thread", { params: { with: withUserId } });
