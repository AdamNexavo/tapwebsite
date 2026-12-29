import { useEffect } from "react";
import { SOLLICITATIE_URL } from "@/lib/consoleFormulier";

const PAGE_TITLE = "TAP Crew | Solliciteren";
const PAGE_DESCRIPTION =
  "Solliciteer direct bij TAP Crew. Vul het formulier in en werk mee als horeca- of hospitalitycrew op evenementen in heel Nederland.";

const Solliciteren = () => {
  useEffect(() => {
    document.title = PAGE_TITLE;

    const metaDescription = document.querySelector('meta[name="description"]');
    const previousDescription = metaDescription?.getAttribute("content");
    metaDescription?.setAttribute("content", PAGE_DESCRIPTION);

    return () => {
      if (previousDescription) metaDescription?.setAttribute("content", previousDescription);
    };
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Bewust zonder header en footer: een lege pagina met alleen het formulier. */}
      <main className="bg-white">
        {/* Het formulier heeft zelf al een logo en titel; deze h1 is voor zoekmachines en schermlezers. */}
        <h1 className="sr-only">Solliciteren bij TAP Crew</h1>
        <iframe
          src={SOLLICITATIE_URL}
          title="Solliciteren bij TAP Crew"
          className="block w-full border-0 bg-white h-[max(1250px,calc(100vh-4rem))] md:h-[max(1050px,calc(100vh-4rem))]"
        />
        <p className="px-4 py-5 text-center text-sm text-foreground/70">
          Lukt het niet? Mail ons op{" "}
          <a href="mailto:werkenbij@tapcrew.nl" className="underline hover:text-accent transition-colors">
            werkenbij@tapcrew.nl
          </a>
          .
        </p>
      </main>
    </div>
  );
};

export default Solliciteren;
