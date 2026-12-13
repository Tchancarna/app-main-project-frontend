import axios from "axios";

// Endereço do backend (definido no ficheiro .env)
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:3000/api",
});

// Mensagem de erro para mostrar ao utilizador
export const errMsg = (e) =>
  (e.response && e.response.data && e.response.data.msg) ||
  "Não foi possível contactar a API. Confirma que o backend está a correr na porta 3000.";

export const euro = (n) => Number(n).toFixed(2).replace(".", ",") + " €";
export const nota = (n) => Number(n).toFixed(1).replace(".", ",");
export const estrelas = (n) => "★".repeat(n) + "☆".repeat(5 - n);

export default api;
