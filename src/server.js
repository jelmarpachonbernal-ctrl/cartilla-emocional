const express = require('express');
const path = require('path');
const config = require('./config');
const { sendTextMessage, downloadMedia, markMessageAsRead } = require('./whatsapp');
const { handleIncomingMessage } = require('./jackie');

const app = express();

app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '..', 'public')));

const publicDir = path.join(__dirname, '..', 'public');
app.get('/politica-privacidad', (_req, res) => {
  res.sendFile(path.join(publicDir, 'politica-privacidad.html'));
});
app.get('/terminos', (_req, res) => {
  res.sendFile(path.join(publicDir, 'terminos.html'));
});
app.get('/eliminacion-datos', (_req, res) => {
  res.sendFile(path.join(publicDir, 'eliminacion-datos.html'));
});

app.get('/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'whatsapp-cloud-api-bot',
    app: 'Pachon Solutions',
    hasToken: Boolean(config.whatsappToken && !config.whatsappToken.startsWith('REEMPLAZA')),
    hasPhoneNumberId: Boolean(
      config.phoneNumberId && !config.phoneNumberId.startsWith('REEMPLAZA')
    ),
    openaiEnabled: Boolean(config.openaiApiKey),
  });
});

/**
 * Verificación del webhook (Meta hace GET al configurar la URL).
 * En Meta:
 *  - Callback URL: https://TU-DOMINIO/webhook
 *  - Verify token: el mismo VERIFY_TOKEN del .env
 */
app.get('/webhook', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (mode === 'subscribe' && token === config.verifyToken) {
    console.log('Webhook verificado correctamente');
    return res.status(200).send(challenge);
  }

  console.warn('Fallo de verificación de webhook', { mode, tokenReceived: Boolean(token) });
  return res.sendStatus(403);
});

/**
 * Eventos entrantes de WhatsApp.
 */
app.post('/webhook', async (req, res) => {
  // Responder rápido a Meta (evita reintentos)
  res.sendStatus(200);

  try {
    const body = req.body;
    if (body?.object !== 'whatsapp_business_account') {
      return;
    }

    for (const entry of body.entry || []) {
      for (const change of entry.changes || []) {
        const value = change.value;
        if (!value?.messages) continue;

        const contactName = value.contacts?.[0]?.profile?.name || 'Usuario';

        for (const message of value.messages) {
          const from = message.from;
          const messageId = message.id;

          try {
            await markMessageAsRead(messageId);
          } catch (err) {
            console.warn('No se pudo marcar como leído:', err.message);
          }

          let userText = '';
          let mediaBuffer = null;
          let mediaMime = null;

          if (message.type === 'text') {
            userText = message.text?.body || '';
          } else if (message.type === 'audio' || message.type === 'voice') {
            const mediaId = message.audio?.id || message.voice?.id;
            if (mediaId) {
              const media = await downloadMedia(mediaId);
              mediaBuffer = media.buffer;
              mediaMime = media.mimeType;
              userText = '[nota de voz]';
            }
          } else if (message.type === 'image') {
            userText = message.image?.caption || '[imagen recibida]';
          } else if (message.type === 'button') {
            userText = message.button?.text || '';
          } else if (message.type === 'interactive') {
            userText =
              message.interactive?.button_reply?.title ||
              message.interactive?.list_reply?.title ||
              '';
          } else {
            userText = `[mensaje tipo ${message.type} no soportado aún]`;
          }

          console.log(`Mensaje de ${contactName} (${from}): ${userText}`);

          const reply = await handleIncomingMessage({
            from,
            contactName,
            userText,
            mediaBuffer,
            mediaMime,
            rawMessage: message,
          });

          if (reply) {
            await sendTextMessage(from, reply);
          }
        }
      }
    }
  } catch (err) {
    console.error('Error procesando webhook:', err);
  }
});

app.get('/', (_req, res) => {
  res.type('html').send(`<!doctype html>
<html lang="es"><head><meta charset="utf-8"><title>Pachon Solutions WhatsApp Bot</title></head>
<body style="font-family:system-ui;max-width:640px;margin:2rem auto;padding:0 1rem">
  <h1>Pachon Solutions — WhatsApp Bot</h1>
  <p>Servidor activo. Webhook: <code>/webhook</code></p>
  <ul>
    <li><a href="/politica-privacidad">Política de privacidad</a></li>
    <li><a href="/terminos">Términos</a></li>
    <li><a href="/eliminacion-datos">Eliminación de datos</a></li>
    <li><a href="/health">Health</a></li>
  </ul>
</body></html>`);
});

app.listen(config.port, () => {
  console.log(`WhatsApp bot escuchando en http://localhost:${config.port}`);
  console.log(`Webhook: http://localhost:${config.port}/webhook`);
  if (!config.phoneNumberId || config.phoneNumberId.startsWith('REEMPLAZA')) {
    console.warn(
      '⚠️  PHONE_NUMBER_ID no configurado. En Meta > WhatsApp > API Setup copia el Phone number ID (NO uses el App ID).'
    );
  }
  if (!config.whatsappToken || config.whatsappToken.startsWith('REEMPLAZA')) {
    console.warn('⚠️  WHATSAPP_TOKEN no configurado.');
  }
});
