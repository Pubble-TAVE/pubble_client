export const MAX_INVITE_MEMBER_COUNT = 10;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;

export function isValidEmail(email: string) {
  return EMAIL_PATTERN.test(email.trim());
}
