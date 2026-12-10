import { describe, expect, it } from "vitest";
import { checkLocation, distanceMeters } from "@/lib/geo";
import { looksLikeOfficeToken } from "@/lib/qr-format";
import { createOfficeQrToken, verifyQrToken } from "@/lib/qr-token";
import { FAR_AWAY, INSIDE, office } from "./support/fixtures";

const SECRET = "unit-test-secret-0123456789abcdef0123456789";

describe("printed office QR token", () => {
  it("is a fixed code that keeps working (one scan does not use it up)", () => {
    const token = createOfficeQrToken(SECRET, "1");
    expect(looksLikeOfficeToken(token)).toBe(true);
    expect(createOfficeQrToken(SECRET, "1")).toBe(token);
    for (let i = 0; i < 5; i++) expect(verifyQrToken(token, SECRET, "1")).toEqual({ ok: true });
  });

  it("an older printout stops working once QR_CODE_VERSION changes", () => {
    const old = createOfficeQrToken(SECRET, "1");
    expect(verifyQrToken(old, SECRET, "2")).toEqual({ ok: false, reason: "REPLACED" });
    expect(verifyQrToken(createOfficeQrToken(SECRET, "2"), SECRET, "2")).toEqual({ ok: true });
  });

  it("rejects tampered codes and codes signed with another secret", () => {
    const token = createOfficeQrToken(SECRET, "1");
    const [p, , sig] = token.split(".");
    // Changing the version breaks the signature: nobody can make a new valid code.
    expect(verifyQrToken([p, "2", sig].join("."), SECRET, "2")).toEqual({ ok: false, reason: "INVALID" });
    expect(verifyQrToken(token, "another-secret-0123456789abcdef012345", "1")).toEqual({ ok: false, reason: "INVALID" });
    expect(verifyQrToken("hello", SECRET, "1")).toEqual({ ok: false, reason: "INVALID" });
    expect(verifyQrToken(undefined, SECRET, "1")).toEqual({ ok: false, reason: "INVALID" });
    expect(looksLikeOfficeToken("https://example.com")).toBe(false);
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
