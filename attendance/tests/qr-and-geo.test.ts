import { describe, expect, it } from "vitest";
import { checkLocation, distanceMeters } from "@/lib/geo";
import { looksLikeOfficeToken } from "@/lib/qr-format";
import { createQrToken, verifyQrToken } from "@/lib/qr-token";
import { FAR_AWAY, INSIDE, office } from "./support/fixtures";

const SECRET = "unit-test-secret-0123456789abcdef0123456789";
const t0 = new Date("2026-12-10T04:00:00Z");

describe("office QR token", () => {
  it("is valid for 30 seconds and then expires", () => {
    const { token } = createQrToken(SECRET, t0, 30);
    expect(looksLikeOfficeToken(token)).toBe(true);
    expect(verifyQrToken(token, SECRET, new Date(t0.getTime() + 29_000)).ok).toBe(true);
    expect(verifyQrToken(token, SECRET, new Date(t0.getTime() + 30_000)).ok).toBe(true);
    expect(verifyQrToken(token, SECRET, new Date(t0.getTime() + 31_000))).toEqual({ ok: false, reason: "EXPIRED" });
  });

  it("rejects tampered tokens and tokens signed with another secret", () => {
    const { token } = createQrToken(SECRET, t0, 30);
    const [p, exp, nonce, sig] = token.split(".");
    // Pushing the expiry forward breaks the signature.
    const extended = [p, (parseInt(exp, 36) + 3600).toString(36), nonce, sig].join(".");
    expect(verifyQrToken(extended, SECRET, t0)).toEqual({ ok: false, reason: "INVALID" });
    expect(verifyQrToken(token, "another-secret-0123456789abcdef012345", t0)).toEqual({ ok: false, reason: "INVALID" });
    expect(verifyQrToken("hello", SECRET, t0)).toEqual({ ok: false, reason: "INVALID" });
    expect(verifyQrToken(undefined, SECRET, t0)).toEqual({ ok: false, reason: "INVALID" });
  });

  it("can be verified any number of times (one scan does not use it up)", () => {
    const { token } = createQrToken(SECRET, t0, 30);
    for (let i = 0; i < 5; i++) expect(verifyQrToken(token, SECRET, t0).ok).toBe(true);
  });
});

describe("geofence", () => {
  it("measures distance correctly", () => {
    // 0.001° of latitude ≈ 111 m
    expect(distanceMeters(30.9, 75.85, 30.901, 75.85)).toBeGreaterThan(110);
    expect(distanceMeters(30.9, 75.85, 30.901, 75.85)).toBeLessThan(112);
  });

  it("accepts a precise position inside the radius", () => {
    const r = checkLocation(INSIDE, office);
    expect(r).toMatchObject({ ok: true, accuracyM: 12 });
    expect(r.ok && r.distanceM).toBeLessThanOrEqual(25);
  });

  it("rejects a position outside the radius", () => {
    expect(checkLocation(FAR_AWAY, office)).toMatchObject({ ok: false, reason: "OUTSIDE", radiusM: 100 });
    // ~111 m: just outside 100 m
    expect(checkLocation({ latitude: 30.901, longitude: 75.85, accuracy: 5 }, office)).toMatchObject({
      ok: false,
      reason: "OUTSIDE",
    });
  });

  it("rejects a reading whose uncertainty is too large, even if the point is inside", () => {
    expect(checkLocation({ ...INSIDE, accuracy: 400 }, office)).toMatchObject({ ok: false, reason: "INACCURATE" });
  });

  it("rejects invalid coordinates", () => {
    for (const bad of [
      { latitude: NaN, longitude: 75.85, accuracy: 10 },
      { latitude: 91, longitude: 75.85, accuracy: 10 },
      { latitude: 30.9, longitude: 181, accuracy: 10 },
      { latitude: "30.9", longitude: 75.85, accuracy: 10 },
      { latitude: 30.9, longitude: 75.85, accuracy: 0 },
      { latitude: 30.9, longitude: 75.85, accuracy: -5 },
      { latitude: 30.9, longitude: 75.85 },
    ]) {
      expect(checkLocation(bad as never, office)).toEqual({ ok: false, reason: "INVALID_LOCATION" });
    }
  });
});
