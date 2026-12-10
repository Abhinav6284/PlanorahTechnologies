/** Shared by server and browser: the shape of an office QR token (no secrets here). */
export const QR_PREFIX = "PLA1";

export function looksLikeOfficeToken(text: string): boolean {
  return text.length <= 100 && text.startsWith(`${QR_PREFIX}.`) && text.split(".").length === 4;
}
