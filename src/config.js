require('dotenv').config();

function requiredHint(name, value) {
  if (!value) {
    console.warn(`Variable faltante: ${name}`);
  }
  return value || '';
}

const config = {
  port: Number(process.env.PORT || 3000),
  verifyToken: process.env.VERIFY_TOKEN || 'pachon_verify_token_2026',
  whatsappToken: requiredHint('WHATSAPP_TOKEN', process.env.WHATSAPP_TOKEN),
  phoneNumberId: requiredHint('PHONE_NUMBER_ID', process.env.PHONE_NUMBER_ID),
  metaAppId: process.env.META_APP_ID || '449535949070912',
  metaAppSecret: process.env.META_APP_SECRET || '',
  graphApiVersion: process.env.GRAPH_API_VERSION || 'v21.0',
  openaiApiKey: process.env.OPENAI_API_KEY || '',
  openaiModel: process.env.OPENAI_MODEL || 'gpt-4o-mini',
};

module.exports = config;
