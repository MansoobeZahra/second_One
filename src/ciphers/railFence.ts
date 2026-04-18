// ============================================================
// Rail Fence Cipher
// Writes text in a zigzag pattern across `rails` rows, then reads
// each row in order. decrypt() reconstructs the rail positions
// based on text length and rails count, then restores original order.
// ============================================================

export function encrypt(text: string, rails: number): string {
  if (rails < 2 || rails >= text.length) return text;

  const fence: string[][] = Array.from({ length: rails }, () => []);
  let rail = 0;
  let direction = 1;

  for (const ch of text) {
    fence[rail].push(ch);
    if (rail === 0) direction = 1;
    else if (rail === rails - 1) direction = -1;
    rail += direction;
  }

  return fence.map((r) => r.join('')).join('');
}

export function decrypt(text: string, rails: number): string {
  if (rails < 2 || rails >= text.length) return text;

  const n = text.length;
  // Build the zigzag rail index map
  const railMap: number[] = new Array(n);
  let rail = 0;
  let direction = 1;
  for (let i = 0; i < n; i++) {
    railMap[i] = rail;
    if (rail === 0) direction = 1;
    else if (rail === rails - 1) direction = -1;
    rail += direction;
  }

  // Count characters per rail
  const railLengths: number[] = new Array(rails).fill(0);
  for (const r of railMap) railLengths[r]++;

  // Slice text into rail strings
  const railStrings: string[] = [];
  let pos = 0;
  for (let r = 0; r < rails; r++) {
    railStrings.push(text.substring(pos, pos + railLengths[r]));
    pos += railLengths[r];
  }

  // Read characters back in zigzag order
  const railPointers: number[] = new Array(rails).fill(0);
  let result = '';
  for (let i = 0; i < n; i++) {
    const r = railMap[i];
    result += railStrings[r][railPointers[r]++];
  }
  return result;
}
