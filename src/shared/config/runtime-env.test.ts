import { afterEach, describe, expect, it } from "vitest";

import { isE2EBypassEnabled, isProtectedWebRuntime } from "./runtime-env";

const originalEnv = process.env.TASTILE_ENV;
const originalBypass = process.env.E2E_BYPASS_AUTH;

afterEach(() => {
  if (originalEnv === undefined) delete process.env.TASTILE_ENV;
  else process.env.TASTILE_ENV = originalEnv;
  if (originalBypass === undefined) delete process.env.E2E_BYPASS_AUTH;
  else process.env.E2E_BYPASS_AUTH = originalBypass;
});

describe("runtime env guards", () => {
  it.each(["preview", "staging", "production", "prod"])(
    "protects the %s runtime from E2E auth bypass",
    (env) => {
      process.env.TASTILE_ENV = env;
      process.env.E2E_BYPASS_AUTH = "1";

      expect(isProtectedWebRuntime()).toBe(true);
      expect(isE2EBypassEnabled()).toBe(false);
    },
  );

  it("allows the explicit bypass only outside protected environments", () => {
    process.env.TASTILE_ENV = "development";
    process.env.E2E_BYPASS_AUTH = "1";

    expect(isProtectedWebRuntime()).toBe(false);
    expect(isE2EBypassEnabled()).toBe(true);
  });

  it("fails closed for an unknown runtime env", () => {
    process.env.TASTILE_ENV = "staginng";
    process.env.E2E_BYPASS_AUTH = "1";

    expect(isProtectedWebRuntime()).toBe(true);
    expect(isE2EBypassEnabled()).toBe(false);
  });

  it("fails closed when the runtime env is unset", () => {
    delete process.env.TASTILE_ENV;
    process.env.E2E_BYPASS_AUTH = "1";

    expect(isProtectedWebRuntime()).toBe(true);
    expect(isE2EBypassEnabled()).toBe(false);
  });
});
