import axios from "axios";

// import envFrontEnd from "@/config/envFrontEnd";

console.log(process.env.NEXT_PUBLIC_API_URL)

const serverBaseUrl = (process.env.API_URL ?? "http://localhost:5150").replace(/\/$/, "");

export const http = axios.create({
  baseURL: typeof window === "undefined" ? serverBaseUrl : "/api/backend",
});
