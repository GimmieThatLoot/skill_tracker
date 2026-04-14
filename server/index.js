const express = require('express');
const cors = require('cors'); // 1. Подключаем CORS
const app = express();
const PORT = 5000;

app.use(cors()); // 2. Разрешаем запросы со всех адресов

app.get('/api/hello', (req, res) => {
  res.json({ message: 'Привет от сервера SysGears!' });
});

app.listen(PORT, () => {
  console.log(`Сервер работает на http://localhost:${PORT}`);
});