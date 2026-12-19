import { api, privateRequest } from "./api";

export async function login(values) {
  const response = await api.post("/login", values)

  return response.data
  
}
export async function register(values) {

  const response = await api.post("/register", values)

  return response.data;
}
export async function logout(session) {
  // TODO 5.2: Usa privateRequest para enviar POST /logout.
  throw new Error("Conecta el servicio de logout");
}
