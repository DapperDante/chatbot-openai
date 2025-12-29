import 'dotenv/config';
import { Client, LocalAuth } from 'whatsapp-web.js';
import  qrcode from 'qrcode-terminal';
import OpenAI from 'openai';

// Configura tu clave de OpenAI
const openai = new OpenAI({
  apiKey: process.env.API_KEY,
});

// Inicia sesión con autenticación local (usando Chrome instalado)
const client = new Client({
  authStrategy: new LocalAuth(),
  puppeteer: {
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  }
});

client.on('qr', qr => {
  qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
  console.log('✅ Bot de WhatsApp conectado y funcionando');
});

client.on('message', async message => {
  if (message.fromMe) return;
  try {
    const respuestaIA = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: 'Eres un asistente útil que responde de forma clara y amigable.' },
        { role: 'user', content: message.body }
      ],
    });
    const respuesta = respuestaIA.choices[0].message.content;
    await message.reply(respuesta);
  } catch (err) {
    console.error('❌ Error al procesar mensaje:', err);
    await message.reply('Hubo un error al responder. Intenta más tarde.');
  }
});

client.initialize();