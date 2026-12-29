import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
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
      <Header />
      <main className="bg-white pt-24 pb-12 sm:pb-16">
        {/* Het formulier heeft zelf al een logo en titel; deze h1 is voor zoekmachines en schermlezers. */}
        <h1 className="sr-only">Solliciteren bij TAP Crew</h1>
        <iframe
          src={SOLLICITATIE_URL}
          title="Solliciteren bij TAP Crew"
          className="block w-full border-0 bg-white h-[1250px] md:h-[1050px]"
        />
        <p className="px-4 pt-6 text-center text-sm text-foreground/70">
          Lukt het niet? Mail ons op{" "}
          <a href="mailto:werkenbij@tapcrew.nl" className="underline hover:text-accent transition-colors">
            werkenbij@tapcrew.nl
          </a>
          .
        </p>
      </main>
      <Footer />
    </div>
  );
};

export default Solliciteren;
