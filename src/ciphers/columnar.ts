// ============================================================
// Columnar Transposition Cipher
// Writes plaintext into rows of width = keyword.length, then
// reads columns in the alphabetical order of the keyword letters.
// decrypt() reverses this by knowing column lengths and order.
// ============================================================

function getColumnOrder(keyword: string): number[] {
  const key = keyword.toLowerCase().replace(/[^a-z]/g, '') || 'key';
  // Sort indices by the character at each position
  return key
    .split('')
    .map((ch, i) => ({ ch, i }))
    .sort((a, b) => a.ch.localeCompare(b.ch) || a.i - b.i)
    .map((x) => x.i);
}

export function encrypt(text: string, keyword: string): string {
  if (!text) return '';
  const order = getColumnOrder(keyword);
  const cols = order.length;
  
  return order.map((col) => {
    let colText = '';
    for (let i = col; i < text.length; i += cols) {
      colText += text[i];
    }
    return colText;
  }).join('');
}

export function decrypt(text: string, keyword: string): string {
  if (!text) return '';
  const order = getColumnOrder(keyword);
  const cols = order.length;
  const rows = Math.ceil(text.length / cols);
  
  // Number of elements in the last row
  const remainder = text.length % cols;
  const fullCols = remainder === 0 ? cols : remainder;

  // Calculate length of each column
  const colLengths: number[] = new Array(cols).fill(rows);
  if (remainder > 0) {
    for (let i = remainder; i < cols; i++) {
      colLengths[i] = rows - 1;
    }
  }

  // Extract columns based on sorted order
  let pos = 0;
  const colStrings: string[] = new Array(cols).fill('');
  for (const sortedCol of order) {
    const len = colLengths[sortedCol];
    colStrings[sortedCol] = text.substring(pos, pos + len);
    pos += len;
  }

  // Reconstruct the plaintext row by row
  let result = '';
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      if (colStrings[col] && colStrings[col][row]) {
        result += colStrings[col][row];
      }
    }
  }
  return result;
}
