import { describe, expect, it } from "vitest";
import { construireCsp } from "./csp";

describe("CSP", () => {
  const prod = construireCsp("abc", false);
  it("scripts : nonce, jamais unsafe-inline ni unsafe-eval en production", () => {
    const scripts = prod.split("; ").find((d) => d.startsWith("script-src"))!;
    expect(scripts).toContain("'nonce-abc'");
    expect(scripts).not.toContain("unsafe-inline");
    expect(scripts).not.toContain("unsafe-eval");
  });
  it("interdit l'affichage du site dans un cadre et les plugins", () => {
    expect(prod).toContain("frame-ancestors 'none'");
    expect(prod).toContain("object-src 'none'");
    expect(prod).toContain("upgrade-insecure-requests");
  });
  it("développement : unsafe-eval autorisé (React), pas de https forcé", () => {
    const dev = construireCsp("abc", true);
    expect(dev).toContain("'unsafe-eval'");
    expect(dev).not.toContain("upgrade-insecure-requests");
  });
});
