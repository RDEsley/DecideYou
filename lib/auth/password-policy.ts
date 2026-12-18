/**
 * Política de senha compartilhada entre cliente (feedback imediato) e servidor (regra real).
 * Lista curta das senhas mais vazadas (incluindo variações comuns no Brasil).
 */
export const MIN_PASSWORD_LENGTH = 10;
export const MAX_PASSWORD_LENGTH = 128;

const COMMON = new Set([
  "1234567890",
  "12345678910",
  "0123456789",
  "1234567891",
  "123456789a",
  "a123456789",
  "qwertyuiop",
  "1q2w3e4r5t",
  "1q2w3e4r5t6y",
  "qwerty1234",
  "password12",
  "password123",
  "senha12345",
  "senha123456",
  "minhasenha",
  "minhasenha123",
  "brasil2024",
  "brasil2025",
  "brasil2026",
  "flamengo123",
  "corinthians",
  "palmeiras123",
  "iloveyou123",
  "abcdefghij",
  "abc1234567",
  "1111111111",
  "0000000000",
  "aaaaaaaaaa",
  "decideyou123",
  "decideyou",
]);

export type PasswordCheck = { ok: true } | { ok: false; reason: string };

export function checkPassword(password: string): PasswordCheck {
  if (password.length < MIN_PASSWORD_LENGTH) {
    return { ok: false, reason: `Use pelo menos ${MIN_PASSWORD_LENGTH} caracteres.` };
  }
  if (password.length > MAX_PASSWORD_LENGTH) {
    return { ok: false, reason: `Use no máximo ${MAX_PASSWORD_LENGTH} caracteres.` };
  }
  const normalized = password.toLowerCase().trim();
  if (COMMON.has(normalized) || /^(.)\1+$/.test(normalized)) {
    return { ok: false, reason: "Essa senha é muito comum. Tente uma frase curta, como “cebola-dourada-no-ponto”." };
  }
  return { ok: true };
}

/** Força aproximada (0 a 4) só para o medidor visual. */
export function passwordStrength(password: string): 0 | 1 | 2 | 3 | 4 {
  if (!password) return 0;
  let score = 0;
  if (password.length >= MIN_PASSWORD_LENGTH) score++;
  if (password.length >= 14) score++;
  if (/[a-z]/.test(password) && /[A-Z0-9]/.test(password)) score++;
  if (/[^a-zA-Z0-9]/.test(password)) score++;
  if (!checkPassword(password).ok) return Math.min(score, 1) as 0 | 1;
  return Math.min(score, 4) as 0 | 1 | 2 | 3 | 4;
}
