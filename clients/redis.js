import { createClient } from "redis";
import { REDIS } from "../config/env.js";
import { loggerSystemError } from "../config/logger.js";

const client = createClient({
  url: REDIS.URL,
  socket: {
    connectTimeout: 10000,
    reconnectStrategy: false,
  },
});

client.on("connect", () => console.log("✅ Conectado a Redis"));

client.on("error", () => {
  console.log("❌ Error de conexión a Redis");
  loggerSystemError.error("Redis: Error al conectar");
});

await client.connect();

export default client;