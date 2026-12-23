import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const file = new URL('../services/pre-alpha/api/service.json', import.meta.url);
if (!existsSync(file)) {
  console.error('Run the Quick start to create services/pre-alpha/api/service.json first.');
  process.exit(1);
}

const service = JSON.parse(readFileSync(file, 'utf8'));
const dependencies = service.dependsOn ?? [];
if (!Array.isArray(dependencies)) {
  console.error('service.json dependsOn must be an array.');
  process.exit(1);
}

if (!dependencies.some((dependency) => dependency === 'database' || dependency?.name === 'database')) {
  service.dependsOn = [...dependencies, 'database'];
  writeFileSync(file, JSON.stringify(service, null, 2) + '\n');
}
