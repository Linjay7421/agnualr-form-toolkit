const TAIWAN_ID_CODE_MAP: Record<string, number> = {
  A: 10, B: 11, C: 12, D: 13, E: 14,
  F: 15, G: 16, H: 17, I: 34, J: 18,
  K: 19, L: 20, M: 21, N: 22, O: 35,
  P: 23, Q: 24, R: 25, S: 26, T: 27,
  U: 28, V: 29, W: 32, X: 30, Y: 31, Z: 33,
};

export function isValidNID(id: string): boolean {
  const value = id.trim().toUpperCase();

  // Format: 1 letter + 9 digits
  if (!/^[A-Z][12]\d{8}$/.test(value)) {
    return false;
  }

  const code = TAIWAN_ID_CODE_MAP[value[0]];
  if (code == null) {
    return false;
  }

  const digits = value.slice(1).split('').map(Number);

  // Letter converted to two digits
  const n1 = Math.floor(code / 10);
  const n2 = code % 10;

  // Weighted sum
  let sum = 0;
  sum += n1 * 1;
  sum += n2 * 9;
  sum += digits[0] * 8;
  sum += digits[1] * 7;
  sum += digits[2] * 6;
  sum += digits[3] * 5;
  sum += digits[4] * 4;
  sum += digits[5] * 3;
  sum += digits[6] * 2;
  sum += digits[7] * 1;
  sum += digits[8] * 1;

  return sum % 10 === 0;
}