const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\+?[0-9]{7,15}$/;

export function detectIdType(identifier: string): 'email' | 'phone' | null {
  if (EMAIL_REGEX.test(identifier)) return 'email';
  if (PHONE_REGEX.test(identifier)) return 'phone';
  return null;
}
