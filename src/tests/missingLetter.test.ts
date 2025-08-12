import { describe, it, expect } from 'vitest';
import { firstMissingLetter } from '@/domain/utils/missingLetter';

describe('primeira letra que perde', () => {
  it('deve retornar a primeira letra que falta em um nome', () => {
    expect(firstMissingLetter('José Silva')).toBe('B');
    expect(firstMissingLetter('Maria Santos')).toBe('B');
  });

  it('should handle names with accents and diacritics', () => {
    expect(firstMissingLetter('José Antônio')).toBe('B');
    expect(firstMissingLetter('João Ãndré')).toBe('B');
  });

  it('deve lidar com nomes com acentos e sinais diacríticos', () => {
    expect(firstMissingLetter('Ana-Maria 123')).toBe('B');
    expect(firstMissingLetter('Carlos@Silva.com')).toBe('B');
  });

  it('deve retornar "-" quando todas as letras estiverem presentes', () => {
    expect(firstMissingLetter('The quick brown fox jumps over lazy dog')).toBe('-');
    expect(firstMissingLetter('ABCDEFGHIJKLMNOPQRSTUVWXYZ')).toBe('-');
  });

  it('deve manipular strings vazias', () => {
    expect(firstMissingLetter('')).toBe('A');
  });

  it('não deve diferenciar maiúsculas de minúsculas', () => {
    expect(firstMissingLetter('JOSÉ SILVA')).toBe('B');
    expect(firstMissingLetter('josé silva')).toBe('B');
  });

  it('deve lidar corretamente com a cobertura completa do alfabeto', () => {
    const fullAlphabet = 'abcdefghijklmnopqrstuvwxyz';
    expect(firstMissingLetter(fullAlphabet)).toBe('-');

    const almostFull = 'abcdefghijklmnopqrstuvwxy';
    expect(firstMissingLetter(almostFull)).toBe('Z');
  });

  it('deve lidar com nomes em portugues com acentos comuns', () => {
    expect(firstMissingLetter('João')).toBe('B');
    expect(firstMissingLetter('José')).toBe('A');
    expect(firstMissingLetter('António')).toBe('B');
    expect(firstMissingLetter('Fátima')).toBe('B');
  });
});
