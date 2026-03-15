import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const getLivres = () => API.get("/livres");
export const getLivreById = (id) => API.get(`/livres/${id}`);
export const createLivre = (data) => API.post("/livres", data);
export const updateLivre = (id, data) => API.put(`/livres/${id}`, data);
export const deleteLivre = (id) => API.delete(`/livres/${id}`);