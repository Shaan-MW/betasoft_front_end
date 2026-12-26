export const PHONE_ERROR =
  "Enter a valid Sri Lankan mobile number, for example 077 123 4567 or +94 77 123 4567.";

/**
 * Converts a Sri Lankan mobile number to the national form (0771234567).
 * Returns null when the value is not a valid mobile number.
 * Mirrors App\Support\SriLankanPhone on the backend.
 */
export function normalizeSriLankanPhone(value: string): string | null {
  const trimmed = value.trim();

  if (!trimmed || !/^\+?[0-9\s\-().]+$/.test(trimmed)) {
    return null;
  }

  const hadPlus = trimmed.startsWith("+");
  let digits = trimmed.replace(/\D+/g, "");

  if (digits.startsWith("0094")) {
    digits = `0${digits.slice(4)}`;
  } else if (hadPlus && digits.startsWith("94")) {
    digits = `0${digits.slice(2)}`;
  } else if (!hadPlus && digits.length === 11 && digits.startsWith("94")) {
    digits = `0${digits.slice(2)}`;
  }

  return /^07[0-8][0-9]{7}$/.test(digits) ? digits : null;
}
