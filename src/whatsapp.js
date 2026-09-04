const config = require('./config');

const GRAPH_BASE = `https://graph.facebook.com/${config.graphApiVersion}`;

async function graphFetch(url, options = {}) {
  const res = await fetch(url, {
    ...options,
    headers: {
      Authorization: `Bearer ${config.whatsappToken}`,
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });

  const text = await res.text();
  let data;
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    data = { raw: text };
  }

  if (!res.ok) {
    const msg = data?.error?.message || text || res.statusText;
    throw new Error(`WhatsApp API ${res.status}: ${msg}`);
  }

  return data;
}

async function sendTextMessage(to, body) {
  if (!config.phoneNumberId || config.phoneNumberId.startsWith('REEMPLAZA')) {
    throw new Error('PHONE_NUMBER_ID inválido. Usa el Phone number ID de WhatsApp, no el App ID.');
  }

  return graphFetch(`${GRAPH_BASE}/${config.phoneNumberId}/messages`, {
    method: 'POST',
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      recipient_type: 'individual',
      to,
      type: 'text',
      text: { preview_url: false, body: String(body).slice(0, 4096) },
    }),
  });
}

async function markMessageAsRead(messageId) {
  return graphFetch(`${GRAPH_BASE}/${config.phoneNumberId}/messages`, {
    method: 'POST',
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      status: 'read',
      message_id: messageId,
    }),
  });
}

async function downloadMedia(mediaId) {
  const meta = await graphFetch(`${GRAPH_BASE}/${mediaId}`);
  if (!meta.url) {
    throw new Error('No se obtuvo URL del media');
  }

  const res = await fetch(meta.url, {
    headers: { Authorization: `Bearer ${config.whatsappToken}` },
  });

  if (!res.ok) {
    throw new Error(`Error descargando media: ${res.status}`);
  }

  const arrayBuffer = await res.arrayBuffer();
  return {
    buffer: Buffer.from(arrayBuffer),
    mimeType: meta.mime_type || res.headers.get('content-type') || 'audio/ogg',
  };
}

module.exports = {
  sendTextMessage,
  markMessageAsRead,
  downloadMedia,
};
