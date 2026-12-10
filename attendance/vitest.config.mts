import path from "node:path";
import { defineConfig } from "vitest/config";

const TEST_DB =
  process.env.TEST_DATABASE_URL ?? "postgresql://planorah:planorah_dev@localhost:5433/attendance_test";

export default defineConfig({
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "src"),
      "server-only": path.resolve(import.meta.dirname, "tests/support/empty.ts"),
    },
  },
  test: {
    environment: "node",
    globalSetup: ["tests/support/global-setup.ts"],
    fileParallelism: false,
    testTimeout: 20000,
    hookTimeout: 60000,
    env: {
      DATABASE_URL: TEST_DB,
      TEST_DATABASE_URL: TEST_DB,
      BETTER_AUTH_SECRET: "test-secret-0123456789abcdef0123456789abcdef",
      BETTER_AUTH_URL: "http://localhost:3000",
      QR_SIGNING_SECRET: "test-qr-secret-0123456789abcdef0123456789abcdef",
      OFFICE_LATITUDE: "30.9000",
      OFFICE_LONGITUDE: "75.8500",
      OFFICE_RADIUS_METERS: "100",
      MAX_LOCATION_ACCURACY_METERS: "50",
    },
  },
});
