const fs = require('fs');

// Load .env before the app creates the database pool
if (fs.existsSync('.env')) process.loadEnvFile();

const app = require('./app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});