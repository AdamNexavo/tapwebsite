/**
 * Formulieren van deze website gaan naar de Crewstars Console.
 * De Console maakt er een aanvraag van en/of mailt info@tapcrew.nl. De klant krijgt geen mail.
 * Alleen bij { ok: true } gaat de bezoeker naar /bedankt; anders zien ze een foutmelding.
 */
export const CONSOLE_URL = ((import.meta.env.VITE_CONSOLE_URL as string | undefined) || "https://crewstars-console.vercel.app").replace(/\/+$/, "");

export type Formulier = "aanvraag" | "contact";
export const formulierAdres = (formulier: Formulier) => `${CONSOLE_URL}/api/website/tap-crew/${formulier}`;

/** Het sollicitatieformulier van de Console, voor in het iframe op /solliciteren. */
export const SOLLICITATIE_URL = `${CONSOLE_URL}/solliciteer/tap-crew?embed=1`;

export const FOUT_ALGEMEEN = "Versturen lukt nu even niet. Probeer het later opnieuw of mail ons op info@tapcrew.nl.";

/** Versturen. Geeft null als het gelukt is, anders de melding voor de bezoeker. */
export async function verstuurFormulier(formulier: Formulier, form: HTMLFormElement, geopendOp: number): Promise<string | null> {
  const data = new FormData(form);
  data.set("_ms", String(Math.max(0, Date.now() - geopendOp)));
  try {
    const res = await fetch(formulierAdres(formulier), { method: "POST", body: data });
    const body = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    if (res.ok && body?.ok === true) return null;
    return body?.error || FOUT_ALGEMEEN;
  } catch {
    return FOUT_ALGEMEEN;
  }
}
