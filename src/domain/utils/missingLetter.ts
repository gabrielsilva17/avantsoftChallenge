/**
 * Returns the first letter of the alphabet (A-Z) that is missing from the given full name.
 * If all letters are present, returns "-".
 * Handles accents/diacritics and special characters properly.
 */
export function firstMissingLetter(fullName: string): string {
  const letters = new Set(
    fullName
      .toLowerCase()
      .normalize('NFD')
      .replace(/\p{Diacritic}/gu, '')
      .replace(/[^a-z]/g, '')
      .split('')
  );
  
  for (let c = 97; c <= 122; c++) {
    const ch = String.fromCharCode(c);
    if (!letters.has(ch)) return ch.toUpperCase();
  }
  
  return '-';
}