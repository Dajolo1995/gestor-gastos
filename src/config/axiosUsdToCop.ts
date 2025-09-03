import axios from "axios";

export const clienteAxios = axios.create({
  baseURL: "https://api.exchangerate.host/convert?from=USD&to=COP",
});
