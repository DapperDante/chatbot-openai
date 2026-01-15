import client from '../clients/redis.js';
import { REDIS } from '../config/env.js';

export const obtenerHistorial = async chatId => {
	const historial = await client.get(`ctx:${chatId}`);
	return historial ? JSON.parse(historial) : [];
};

export const guardarHistorial = async (chatId, historial) => {
	if (historial.length > REDIS.HISTORY_LIMIT * 2) {
		historial.shift();
		historial.shift();
	}
	await client.set(`ctx:${chatId}`, JSON.stringify(historial), {
		EX: REDIS.EX_HISTORY,
	});
};