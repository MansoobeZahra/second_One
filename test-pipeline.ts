import * as ciphers from './src/ciphers';

const nodes = [
  { cipherId: 'caesar', config: { shift: 7 } },
  { cipherId: 'xor', config: { key: 'vyro' } },
  { cipherId: 'base64', config: {} },
  { cipherId: 'columnar', config: { keyword: 'hackathon' } },
  { cipherId: 'vigenere', config: { keyword: 'amna' } },
];

let pt = 'Amna from Islamabad';
let current = pt;
const outputs = [];

for (const n of nodes) {
  current = ciphers.runCipher(n.cipherId as any, n.config as any, current, 'encrypt');
  outputs.push(current);
}

console.log('Final Encrypted:', current);

// Decrypt
nodes.reverse();
for (const n of nodes) {
  current = ciphers.runCipher(n.cipherId as any, n.config as any, current, 'decrypt');
}

console.log('Final Decrypted:', current);
console.log('Match?', pt === current);
