const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

// Smart Environment Loading: 
// 1. Load .env.local first (local overrides, usually gitignored)
// 2. Load .env.stage second (default for dev/stage)
const envLocalPath = path.join(__dirname, '..', '.env.local');
const envStagePath = path.join(__dirname, '..', '.env.stage');

if (fs.existsSync(envLocalPath)) {
  require('dotenv').config({ path: envLocalPath });
}
require('dotenv').config({ path: envStagePath });

const port = process.env.PORT || '3000';

console.log(`Starting development server on port ${port}...`);

const child = spawn('npx', ['next', 'dev', '-p', port], {
  stdio: 'inherit',
  shell: true,
  env: {
    ...process.env,
    PORT: port
  }
});

child.on('error', (error) => {
  console.error('Error starting development server:', error);
  process.exit(1);
});

child.on('exit', (code) => {
  console.log(`Development server exited with code ${code}`);
  process.exit(code);
});
