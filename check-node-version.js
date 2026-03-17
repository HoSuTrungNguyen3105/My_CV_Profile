#!/usr/bin/env node

const semver = require('semver');
const packageJson = require('./package.json');

const currentVersion = process.version;
const requiredVersion = packageJson.engines?.node || '>=20.9.0';

console.log('🔍 Node.js Version Check');
console.log('========================');
console.log(`Current Node.js version: ${currentVersion}`);
console.log(`Required Node.js version: ${requiredVersion}`);

if (semver.satisfies(currentVersion, requiredVersion)) {
  console.log('✅ Node.js version is compatible!');
  process.exit(0);
} else {
  console.log('❌ Node.js version is not compatible!');
  console.log('\n📋 How to upgrade Node.js:');
  console.log('1. Visit https://nodejs.org and download the latest LTS version');
  console.log('2. Or use a version manager like nvm:');
  console.log('   - Windows: https://github.com/coreybutler/nvm-windows');
  console.log('   - macOS/Linux: https://github.com/nvm-sh/nvm');
  console.log('\n🔧 Using nvm (recommended):');
  console.log('   nvm install --lts');
  console.log('   nvm use --lts');
  console.log('\n💡 After upgrading, run: npm run dev');
  process.exit(1);
}