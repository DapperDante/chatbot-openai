import OpenAI from "openai";
import { promptHeader } from "./prompt.js";
import { OPENAI } from "../config/env.js";
import { loggerTokenUsage } from "../config/logger.js";

const openai = new OpenAI({
	apiKey: OPENAI.API_KEY	
});

export async function obtenerRespuestaIA(pregunta, historial = []) {
	if(pregunta.length > OPENAI.CARACTER_LIMIT_INPUT){
		pregunta = pregunta.slice(-OPENAI.CARACTER_LIMIT_INPUT);
	}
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
		temperature: 0.7,
		max_completion_tokens: OPENAI.TOKEN_LIMIT_OUTPUT
	});
	loggerTokenUsage.info(`Prompt tokens: ${respuestaIA.usage.total_tokens}`);
	const respuesta = respuestaIA.choices[0].message.content.trim();
	const nuevoHistorial = [
		...historial,
		{ role: "user", content: pregunta },
		{ role: "assistant", content: respuesta },
	];
	return { respuesta, historial: nuevoHistorial };
}
