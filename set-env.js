import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const targetPath = path.join(__dirname, 'src/environments/environment.prod.ts');

const content = `
export const environment = {
  production: true,
  jamendoClientId: '${process.env.JAMENDO_CLIENT_ID}'
};
`;

fs.writeFileSync(targetPath, content);
console.log('✅ environment.prod.ts generado correctamente');
