import { describe, it, expect, vi, beforeEach } from "vitest";
import { appelApi, ErreurApi } from "../lib/network";

describe("appelApi et ErreurApi (Étape 2 & 10)", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("renvoie les données désérialisées sur réponse 200", async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ status: "ok", resultat: 42 }),
    } as Response);

    const res = await appelApi<{ status: string; resultat: number }>("/api/test");
    expect(res.status).toBe("ok");
    expect(res.resultat).toBe(42);
  });

  it("lève ErreurApi avec le statut HTTP en cas d'échec serveur", async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
    } as Response);

    await expect(appelApi("/api/fail")).rejects.toThrow(ErreurApi);
    try {
      await appelApi("/api/fail");
    } catch (e) {
      expect((e as ErreurApi).statut).toBe(500);
    }
  });

  it("lève ErreurApi(0, 'delai depasse') sur AbortError", async () => {
    const abortError = new DOMException("The operation was aborted", "AbortError");
    global.fetch = vi.fn().mockRejectedValue(abortError);

    await expect(appelApi("/api/timeout")).rejects.toThrow("delai depasse");
  });

  it("lève ErreurApi(0, 'reseau indisponible') sur erreur réseau générique", async () => {
    global.fetch = vi.fn().mockRejectedValue(new TypeError("Failed to fetch"));

    await expect(appelApi("/api/network-down")).rejects.toThrow("reseau indisponible");
  });
});
