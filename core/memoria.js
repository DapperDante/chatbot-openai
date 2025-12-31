import { createClient } from "redis";
import { REDIS } from "../config/env.js";

const client = createClient({
	url: REDIS.URL,
	socket: {
		connectTimeout: 10000,
	},
});

client.on("connect", () => console.log("✅ Conectado a Redis"));

client.on("error", err => console.error("❌ Error Redis:", err));

await client.connect();

export const obtenerHistorial = async chatId => {
	const historial = await client.get(chatId);
	return historial ? JSON.parse(historial) : [];
};

export const guardarHistorial = async (chatId, historial) => {
	await client.set(chatId, JSON.stringify(historial), {
		EX: REDIS.EX,
	});
};
