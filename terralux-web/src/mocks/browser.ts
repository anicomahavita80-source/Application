import { setupWorker } from "msw/browser";
import { handlers } from "./handlers";

export const worker = setupWorker(...handlers);

export async function activerFauxServeur(): Promise<void> {
  if (typeof window === "undefined") return;

  try {
    await worker.start({
      onUnhandledRequest: "bypass",
      serviceWorker: {
        url: "/mockServiceWorker.js",
      },
    });
    console.log("[TerraLux AI] Faux serveur MSW activé avec succès.");
  } catch (err) {
    console.warn("[TerraLux AI] Avertissement MSW:", err);
  }
}
