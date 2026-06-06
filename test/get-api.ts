import { getApiDoc } from '../src/api-get.js';

function main(): void {
  const apiUrl = process.argv[2] || 'http://localhost:8080/v2/api-docs';
  const outputFile = process.argv[3] || './test/api-doc.json';

  console.log(`Fetching API docs from: ${apiUrl}`);
  getApiDoc(apiUrl, outputFile);
  console.log(`API docs saved to: ${outputFile}`);
}

main();