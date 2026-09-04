# Bot WhatsApp Cloud API — Pachon Solutions (Jackie)

Servidor Node.js para recibir y responder mensajes de WhatsApp con la API oficial de Meta.

## Importante sobre tus IDs

| Campo | Valor |
|---|---|
| **App ID** | `449535949070912` ← esto es el ID de la app, **NO** el Phone Number ID |
| **Phone Number ID** | Debes copiarlo en Meta → **WhatsApp** → **API Setup** → *Phone number ID* |
| **Access Token** | Meta → WhatsApp → API Setup → *Temporary / Permanent token* |

Si pones el App ID en `PHONE_NUMBER_ID`, el envío de mensajes falla.

## Seguridad

Si pegaste el Access Token o el App Secret en un chat, **revócalos/rótalos** en Meta y genera otros nuevos antes de producción.

## Requisitos

- Node.js 18+
- App Meta con producto WhatsApp
- URL HTTPS pública para el webhook (Replit, ngrok, etc.)

## Instalación

```bash
npm install
cp .env.example .env
```

Edita `.env`:

```env
VERIFY_TOKEN=pachon_verify_token_2026
WHATSAPP_TOKEN=tu_access_token
PHONE_NUMBER_ID=tu_phone_number_id_real
META_APP_ID=449535949070912
META_APP_SECRET=tu_app_secret
OPENAI_API_KEY=opcional_para_jackie_con_ia
```

## Arranque

```bash
npm start
```

Local + ngrok:

```bash
ngrok http 3000
```

## Configurar webhook en Meta

1. Meta for Developers → tu app **Pachon Solutions** → **WhatsApp** → **Configuración**
2. Callback URL: `https://TU-DOMINIO/webhook`  
   Ejemplo Replit: `https://whats-app-cloud-api-webhook--jelmarpachonber.replit.app/webhook`
3. Verify token: el mismo `VERIFY_TOKEN` del `.env`
4. Suscríbete al campo **messages**

Páginas legales (ya referenciadas en tu app):

- `/politica-privacidad`
- `/terminos`
- `/eliminacion-datos`

## Prueba

Con el servidor corriendo:

```bash
npm run test:webhook
```

Luego envía un WhatsApp al número de prueba de Meta (los números deben estar en la lista de testers).

## Qué hace Jackie

- Recibe texto y notas de voz
- Si hay `OPENAI_API_KEY`: transcribe (Whisper) y responde con el modelo configurado
- Si no hay OpenAI: responde confirmando el mensaje recibido

Gmail / Calendar / Tasks del flujo n8n no están en este servidor; se pueden añadir después como herramientas.
