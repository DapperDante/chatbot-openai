import { Client } from "whatsapp-web.js";
import qrcode from "qrcode-terminal";
import { obtenerRespuestaIA } from "./core/ia.js";
import { obtenerHistorial, guardarHistorial } from "./core/historial.js";
import { registrarPeticion, estaEnBlacklist, tieneRegistro, agregarABlacklist } from "./core/rate-limit.js";
import { loggerSystemError } from "./config/logger.js";
import { PROYECT } from "./config/env.js";

const client = new Client({
	puppeteer: {
		executablePath: PROYECT.PUPPETEER_EXECUTABLE_PATH,
		headless: true,
		args: [
			"--no-sandbox",
			"--disable-setuid-sandbox",
			"--disable-dev-shm-usage",
			"--disable-accelerated-2d-canvas",
			"--no-first-run",
			"--no-zygote",
			"--single-process",
			"--disable-gpu",
		],
	},
	webVersionCache: {
		type: "remote",
		remotePath: `https://raw.githubusercontent.com/wppconnect-team/wa-version/refs/heads/main/html/2.3000.1031490220-alpha.html`,
	},
});

client.on("qr", qr => {
	qrcode.generate(qr, { small: true });
});

client.on("ready", async () => {
	console.log("✅ Bot de WhatsApp conectado y funcionando");
});

client.on("auth_failure", () => {
	loggerSystemError.error("Bot de whatsapp: Fallo en la autenticación");
});

client.on("message", async message => {
	if (message.fromMe) return;
	try {
		if(await estaEnBlacklist(message.from)) {
			await message.reply("Lo siento, estás en la lista negra y no puedes usar el bot.");
			return;
		}
		if(await tieneRegistro(message.from)){
			await agregarABlacklist(message.from);
			await message.reply("Has excedido el límite de uso permitido y has sido agregado a la lista negra.");
			return;
		}
		await registrarPeticion(message.from);
		const historial = await obtenerHistorial(message.from);
		const respuestaIA = await obtenerRespuestaIA(message.body, historial);
		await guardarHistorial(message.from, respuestaIA.historial);
		await message.reply(respuestaIA.respuesta);
	} catch (err) {
		await message.reply("Hubo un error al responder. Intenta más tarde.");
	}
});

client.initialize();
