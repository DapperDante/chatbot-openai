import { Client } from "whatsapp-web.js";
import qrcode from "qrcode-terminal";
import { obtenerRespuestaIA } from "./core/ia.js";
import { obtenerHistorial, guardarHistorial } from "./core/memoria.js";
import { loggerSystemError } from "./config/logger.js";

const client = new Client({
	puppeteer: {
		headless: true,
		executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || "/usr/bin/chromium-browser",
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
});

client.on("qr", qr => {
	qrcode.generate(qr, { small: true });
});

client.on("ready", async () => {
	console.log("✅ Bot de WhatsApp conectado y funcionando");
});

client.on("auth_failure", () =>
	loggerSystemError.error("Bot de whatsapp: Fallo en la autenticación")
);

client.on("message", async message => {
	if (message.fromMe) return;
	try {
		const historial = await obtenerHistorial(message.from);
		const respuestaIA = await obtenerRespuestaIA(message.body, historial);
		await guardarHistorial(message.from, respuestaIA.historial);
		await message.reply(respuestaIA.respuesta);
	} catch (err) {
		console.error("❌ Error al procesar mensaje:", err);
		await message.reply("Hubo un error al responder. Intenta más tarde.");
	}
});

client.initialize();
