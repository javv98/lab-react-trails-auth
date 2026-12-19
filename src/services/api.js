import axios from "axios";
export const api = axios.create({ baseURL: "/api" });

export async function privateRequest(config, { token, onUnauthorized }) {
  config.headers = {
    ...config.headers,
    Authorization: `Bearer ${token}`
  }

  try {
    const response = await api.request(config);
    return response.data;
  } catch (error) {
    // TODO 6: Si el estado HTTP es 401, llama a onUnauthorized(). Mantén el throw.

    throw error;
  }
}
