/**
 * Prueba local del challenge de verificación del webhook (sin Meta).
 */
const http = require('http');

const port = process.env.PORT || 3000;
const verifyToken = process.env.VERIFY_TOKEN || 'pachon_verify_token_2026';
const challenge = 'test_challenge_123';

const url = `http://127.0.0.1:${port}/webhook?hub.mode=subscribe&hub.verify_token=${encodeURIComponent(verifyToken)}&hub.challenge=${challenge}`;

http
  .get(url, (res) => {
    let data = '';
    res.on('data', (chunk) => {
      data += chunk;
    });
    res.on('end', () => {
      if (res.statusCode === 200 && data === challenge) {
        console.log('OK: verificación de webhook correcta');
        process.exit(0);
      }
      console.error('FAIL:', res.statusCode, data);
      process.exit(1);
    });
  })
  .on('error', (err) => {
    console.error('FAIL: no se pudo conectar. ¿Está corriendo npm start?', err.message);
    process.exit(1);
  });
