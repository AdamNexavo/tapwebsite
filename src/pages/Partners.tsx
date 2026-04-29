import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PartnerCard from "@/components/PartnerCard";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import crewstarsLogo from "@/assets/logo-crewstars-zwart-horizontaal.png";
import hireFacesLogo from "@/assets/hirefaces-logo.png";
import crewstarsSamenwerking1 from "@/assets/crewstars-samenwerking-1.png";
import crewstarsSamenwerking2 from "@/assets/crewstars-samenwerking-2.png";
import hireFacesSamenwerking1 from "@/assets/hirefaces-samenwerking-1.png";
import hireFacesSamenwerking2 from "@/assets/hirefaces-samenwerking-2.png";

type PartnerData = {
  name: string;
  intro: string;
  logoSrc?: string;
  expandImageSrc?: string;
  expandImageSrcSecondary?: string;
  expandImagePosition?: string;
  expandImagePositionSecondary?: string;
  websiteUrl?: string;
  websiteLabel?: string;
  websiteIntro?: string;
  details: { title: string; text: string | string[]; eyebrow?: string }[];
};

const partners: PartnerData[] = [
  {
    name: "Crewstars",
    intro:
      "Crewstars verzorgt de technische crew voor op- en afbouw, terwijl TAP Crew tijdens het event de horeca en hospitality op zich neemt.",
    logoSrc: crewstarsLogo,
    expandImageSrc: crewstarsSamenwerking1,
    expandImageSrcSecondary: crewstarsSamenwerking2,
    websiteUrl: "https://www.crewstars.nl",
    websiteLabel: "www.crewstars.nl",
    websiteIntro: "Meer weten over Crewstars?",
    details: [
      {
        title: "Crewstars",
        text: [
          "Crewstars is de partner waarmee TAP Crew is meegegroeid. Vanuit Crewstars is TAP ontstaan, zodat wij ons volledig kunnen focussen op horeca en hospitality binnen evenementen.",
          "Crewstars is vooral zichtbaar vóór en na de show, tijdens de opbouw, voorbereiding en afbouw. TAP Crew is juist zichtbaar tijdens het event zelf, met horeca, hospitality en service richting gasten en bezoekers.",
        ],
      },
      {
        title: "Hoe versterken we elkaar?",
        text: [
          "Crewstars zorgt voor de technische basis op locatie. TAP Crew zorgt voor de gastbeleving tijdens het event. Door deze verdeling kunnen we events van A tot Z ondersteunen wanneer dat gewenst is. Van opbouw tot showdag en van service tot afbouw.",
          "Door korte lijnen, duidelijke afspraken en kennis van dezelfde branche kunnen beide teams snel schakelen.",
        ],
      },
      {
        eyebrow: "Sinds 2021",
        title: "Terug in de tijd",
        text: "De samenwerking begon vanuit Crewstars, waar de behoefte ontstond om horeca en hospitality een eigen duidelijke plek te geven. Vanuit daar is TAP Crew ontstaan. Sindsdien versterken beide merken elkaar op events waar zowel technische crew als hospitalitypersoneel nodig is.",
      },
    ],
  },
  {
    name: "HireFaces",
    intro:
      "Een partner waarmee we samen zorgen voor representatieve service op locatie en flexibele inzet van crew.",
    logoSrc: hireFacesLogo,
    expandImageSrc: hireFacesSamenwerking2,
    expandImageSrcSecondary: hireFacesSamenwerking1,
    expandImagePositionSecondary: "50% 0%",
    websiteUrl: "https://www.hirefaces.nl",
    websiteLabel: "www.hirefaces.nl",
    websiteIntro: "Meer weten over HireFaces?",
    details: [
      {
        title: "HireFaces",
        text: [
          "HireFaces ondersteunt TAP Crew op sommige projecten bij het inzetten van hospitalitypersoneel voor events, merkactivaties en producties. Zo kunnen we breder en flexibeler inzetten wanneer een project daarom vraagt.",
          "Dezelfde werkethiek en visie binnen de evenementenbranche sluiten goed op elkaar aan. Daarom hebben we ervoor gekozen om waar passend onze krachten te bundelen, met kwaliteit en betrouwbaarheid als basis.",
        ],
      },
      {
        title: "Hoe versterken we elkaar?",
        text: [
          "Door korte lijnen, duidelijke afspraken en wederzijds vertrouwen kunnen we samen snel schakelen wanneer extra ondersteuning nodig is.",
          "HireFaces versterkt ons op geselecteerde projecten met aanvullend hospitalitytalent en een sterk netwerk. TAP Crew brengt ervaring mee vanuit horeca, hospitality en service op de vloer.",
        ],
      },
      {
        eyebrow: "Gedeelde aanpak",
        title: "Wat ons verbindt",
        text: "Beide teams werken met een sterke focus op hospitality, uitstraling en duidelijke communicatie. Daardoor voelt een opdracht voor de klant professioneel en vertrouwd aan. Wanneer een project erom vraagt kan HireFaces aanvullend talent en netwerk meebrengen binnen hostessen, modellen en eventpersoneel. De basis blijft TAP Crew, met ervaren horeca- en hospitalitymensen voor events.",
      },
    ],
  },
];

const Partners = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <section className="bg-background pt-32 sm:pt-36 lg:pt-44">
          <div className="container-custom px-4 sm:px-6 lg:px-6 xl:px-8">
            <div className="mx-auto max-w-7xl">
              <h1 className="mb-4 text-3xl font-black uppercase italic leading-tight text-foreground sm:mb-6 sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl">
                Onze partners
              </h1>
              <p className="max-w-3xl text-sm leading-relaxed text-foreground/70 sm:text-base lg:text-lg">
                Sterke evenementen maak je samen. Met onze partners zorgen we voor representatieve crew, duidelijke communicatie en een gastvrije uitvoering op locatie, zodat ieder event professioneel voelt van ontvangst tot laatste contactmoment.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-background py-16 sm:py-20 lg:py-24">
          <div className="container-custom px-4 sm:px-6 lg:px-6 xl:px-8">
            <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:gap-5">
              {partners.map((partner) => (
                <PartnerCard
                  key={partner.name}
                  name={partner.name}
                  intro={partner.intro}
                  details={partner.details}
                  logoSrc={partner.logoSrc}
                  expandImageSrc={partner.expandImageSrc}
                  expandImageSrcSecondary={partner.expandImageSrcSecondary}
                  expandImagePosition={partner.expandImagePosition}
                  expandImagePositionSecondary={partner.expandImagePositionSecondary}
                  websiteUrl={partner.websiteUrl}
                  websiteLabel={partner.websiteLabel}
                  websiteIntro={partner.websiteIntro}
                />
              ))}

              <div className="mt-4 flex min-h-[210px] rounded-2xl bg-[#7a6df7] px-6 pb-6 pt-3 text-white sm:min-h-[230px] sm:px-8 sm:pb-8 sm:pt-4 lg:min-h-[250px] lg:px-10 lg:pb-10 lg:pt-5">
                <div className="flex w-full flex-col justify-between gap-6">
                  <div className="max-w-3xl pt-6 sm:pt-7 lg:pt-8">
                    <h2 className="mb-3 text-2xl font-black leading-tight sm:text-3xl lg:text-4xl">
                      Ook partner worden van ons netwerk?
                    </h2>
                    <p className="text-sm leading-relaxed text-white/85 sm:text-base">
                      Wij staan open voor het bundelen van elkaars krachten. Denk jij iets voor ons te kunnen betekenen binnen events, horeca of hospitality? Dan maken we graag kennis.
                    </p>
                  </div>
                  <Link
                    to="/contact"
                    className="group flex w-full items-center justify-between rounded-full border border-foreground/20 bg-background px-5 py-2 text-left text-sm font-semibold text-foreground no-underline transition-all hover:border-accent hover:bg-background hover:text-accent hover:no-underline"
                  >
                    <span className="flex items-center gap-2">
                      Contact opnemen
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Partners;
