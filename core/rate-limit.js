import client from "../clients/redis.js";
import { REDIS } from "../config/env.js";

export const registrarPeticion = async clave => {
	await client.set(`rate:${clave}`, "1", { EX: REDIS.EX_RATE_LIMIT });
};

export const tieneRegistro = async clave => {
	const registro = await client.get(`rate:${clave}`);
	return Boolean(registro);
};

export const estaEnBlacklist = async clave => {
	const registro = await client.get(`blacklist:${clave}`);
	return Boolean(registro);
};

export const agregarABlacklist = async clave => {
	await client.set(`blacklist:${clave}`, "1", { EX: REDIS.EX_BLACKLIST });
};
