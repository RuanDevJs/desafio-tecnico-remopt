import axios from "axios";

const serverBaseUrl = (process.env.API_URL ?? "http://localhost:5150").replace(/\/$/, "");

export const http = axios.create({
  baseURL: typeof window === "undefined" ? serverBaseUrl : "/api/backend",
});
