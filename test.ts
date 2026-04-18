import * as base64 from './src/ciphers/base64';
import * as columnar from './src/ciphers/columnar';

const pt = "Amna from Islamabad";

const b64E = base64.encrypt(pt);
const b64D = base64.decrypt(b64E);
console.log("Base64 match?", pt === b64D);

const colE = columnar.encrypt(pt, 'hackathon');
const colD = columnar.decrypt(colE, 'hackathon');
console.log("Columnar match?", pt === colD, { pt, colD, E: colE });
