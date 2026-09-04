const config = require('./config');

const SYSTEM_PROMPT = `Eres Jackie, asistente personal de Pachon Solutions.
Respondes por WhatsApp de forma clara, breve y útil en español.
Puedes ayudar con organización, recordatorios, ideas y redacción.
Si no tienes una herramienta conectada (correo, calendario, tareas), indícalo y sugiere el siguiente paso.
No inventes que enviaste correos o creaste eventos si no puedes hacerlo.`;

async function transcribeAudio(buffer, mimeType) {
  if (!config.openaiApiKey) return null;

  const form = new FormData();
  const blob = new Blob([buffer], { type: mimeType || 'audio/ogg' });
  form.append('file', blob, 'voice.ogg');
  form.append('model', 'whisper-1');
  form.append('language', 'es');

  const res = await fetch('https://api.openai.com/v1/audio/transcriptions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${config.openaiApiKey}` },
    body: form,
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Whisper error: ${errText}`);
  }

  const data = await res.json();
  return data.text || null;
}

async function chatWithOpenAI(contactName, userText) {
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${config.openaiApiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: config.openaiModel,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        {
          role: 'user',
          content: `Usuario: ${contactName}\nMensaje: ${userText}`,
        },
      ],
      temperature: 0.4,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`OpenAI error: ${errText}`);
  }

  const data = await res.json();
  return data.choices?.[0]?.message?.content?.trim() || 'No pude generar una respuesta.';
}

function fallbackReply(contactName, userText) {
  if (!userText || userText.startsWith('[')) {
    return `Hola ${contactName}. Soy Jackie (Pachon Solutions). Envíame un mensaje de texto y te ayudo.`;
  }

  return (
    `Hola ${contactName}, recibí tu mensaje:\n\n` +
    `"${userText}"\n\n` +
    `Jackie está activa. Para respuestas con IA, configura OPENAI_API_KEY en el .env.`
  );
}

async function handleIncomingMessage({ contactName, userText, mediaBuffer, mediaMime }) {
  let text = userText;

  if (mediaBuffer && config.openaiApiKey) {
    try {
      const transcribed = await transcribeAudio(mediaBuffer, mediaMime);
      if (transcribed) {
        text = transcribed;
      }
    } catch (err) {
      console.error('Error transcribiendo audio:', err.message);
      return 'Recibí tu nota de voz, pero no pude transcribirla ahora. ¿Puedes escribirme el mensaje?';
    }
  }

  if (config.openaiApiKey) {
    try {
      return await chatWithOpenAI(contactName, text);
    } catch (err) {
      console.error('Error con OpenAI:', err.message);
      return fallbackReply(contactName, text);
    }
  }

  return fallbackReply(contactName, text);
}

module.exports = {
  handleIncomingMessage,
};
