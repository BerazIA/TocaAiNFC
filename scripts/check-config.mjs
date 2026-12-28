import { business } from '../src/business.config.js';
import { validateBusinessConfig } from '../src/lib/links.js';

const problems = validateBusinessConfig(business);

if (business.example) {
  console.log('Aviso: a configuração ainda está marcada como exemplo, com dados fictícios.');
  console.log('Troque os dados e mude example para false antes de gravar a plaquinha.\n');
}

if (problems.length > 0) {
  console.error('Problemas encontrados na configuração:');
  for (const problem of problems) {
    console.error(`- ${problem}`);
  }
  process.exit(1);
}

console.log('Configuração conferida: nenhum problema encontrado.');
