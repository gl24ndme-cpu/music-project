// Простой CORS proxy сервер для Deezer API
const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const cors = require('cors');

const app = express();
const PORT = 3001;

// Включаем CORS для всех запросов
app.use(cors());

// Прокси для Deezer API
app.use('/deezer', createProxyMiddleware({
  target: 'https://api.deezer.com',
  changeOrigin: true,
  pathRewrite: {
    '^/deezer': '' // убираем /deezer из пути
  },
  onProxyReq: (proxyReq, req, res) => {
    console.log(`Proxying request: ${req.method} ${req.url}`);
  },
  onProxyRes: (proxyRes, req, res) => {
    console.log(`Proxy response: ${proxyRes.statusCode} for ${req.url}`);
  }
}));

// Простой endpoint для тестирования
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'CORS Proxy Server is running' });
});

app.listen(PORT, () => {
  console.log(`🚀 CORS Proxy Server running on http://localhost:${PORT}`);
  console.log(`📡 Deezer API available at http://localhost:${PORT}/deezer`);
  console.log(`🔍 Example: http://localhost:${PORT}/deezer/search?q=eminem`);
});

module.exports = app;
