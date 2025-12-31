import OpenAI from "openai";
import { promptHeader } from "./prompt.js";
import { OPENAI } from "../config/env.js";

const openai = new OpenAI({
	apiKey: OPENAI.API_KEY,
});

export async function obtenerRespuestaIA(pregunta, historial = []) {
	const mensajes = [
		{
			role: "system",
			content: promptHeader,
		},
		...historial,
		{
			role: "user",
			content: pregunta,
		},
	];
	const respuestaIA = await openai.chat.completions.create({
		model: OPENAI.MODEL,
		messages: mensajes,
		temperature: 0.7
	});
	const respuesta = respuestaIA.choices[0].message.content.trim();
	const nuevoHistorial = [
		...historial,
		{ role: "user", content: pregunta },
		{ role: "assistant", content: respuesta },
	];
	return { respuesta, historial: nuevoHistorial };
}
