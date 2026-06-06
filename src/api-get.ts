import { execSync } from 'child_process';
import { resolve } from 'path';

export function getApiDoc(apiDocUrl: string, doc: string): void {
  const filePath = resolve(process.cwd(), doc);
  const curl = `curl "${apiDocUrl}" > "${filePath}"`;
  execSync(curl, { encoding: 'buffer' });
}