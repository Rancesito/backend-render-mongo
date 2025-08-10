const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./src/config/db');
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
// Conectar DB
connectDB().then(() => {
  // Rutas
  app.use('/api/auth', require('./src/routes/auth'));
  app.use('/api/user', require('./src/routes/user'));
  app.use('/api/payment', require('./src/routes/payment'));
  app.get('/', (req, res) => res.json({ message: 'API viva ✅' }));
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
}).catch(err => {
  console.error('Fallo al conectar DB:', err);
  process.exit(1);
});
