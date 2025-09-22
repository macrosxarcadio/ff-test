#!/usr/bin/env node

/**
 * Script de desarrollo para probar el proyecto localmente
 * Ejecuta: node scripts/dev.js
 */

const { spawn } = require('child_process');
const path = require('path');

console.log('🚀 Iniciando servidor de desarrollo...\n');

// Verificar si existe .env
const fs = require('fs');
const envPath = path.join(__dirname, '..', '.env');

if (!fs.existsSync(envPath)) {
  console.log('⚠️  No se encontró archivo .env');
  console.log('📝 Copia .env.example a .env y configura tu MP_ACCESS_TOKEN\n');
}

// Ejecutar netlify dev
const netlifyDev = spawn('npx', ['netlify', 'dev'], {
  cwd: path.join(__dirname, '..'),
  stdio: 'inherit',
  shell: true
});

netlifyDev.on('error', (err) => {
  console.error('❌ Error al ejecutar netlify dev:', err.message);
  console.log('\n💡 Asegúrate de tener netlify-cli instalado:');
  console.log('   npm install -g netlify-cli');
});

netlifyDev.on('close', (code) => {
  console.log(`\n🛑 Servidor detenido con código: ${code}`);
});

// Manejar Ctrl+C
process.on('SIGINT', () => {
  console.log('\n🛑 Deteniendo servidor...');
  netlifyDev.kill('SIGINT');
  process.exit(0);
});
