import { createClient } from "redis";
import { REDIS } from "../config/env.js";
import { loggerSystemError } from "../config/logger.js";

const client = createClient({
	url: REDIS.URL,
	socket: {
		connectTimeout: 10000,
		reconnectStrategy: false
	},
});

client.on("connect", () => console.log("✅ Conectado a Redis"));

client.on("error", () => {
	console.log("❌ Error de conexión a Redis");
	loggerSystemError.error('Redis: Error al conectar')
});

await client.connect();

export const obtenerHistorial = async chatId => {
	const historial = await client.get(chatId);
	return historial ? JSON.parse(historial) : [];
};

export const guardarHistorial = async (chatId, historial) => {
	if (historial.length > REDIS.HISTORY_LIMIT * 2) {
		historial.shift();
		historial.shift();
	}
	await client.set(chatId, JSON.stringify(historial), {
		EX: REDIS.EX,
	});
};
