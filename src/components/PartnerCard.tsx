import { ArrowRight } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

type PartnerDetail = {
  title: string;
  text: string | string[];
  eyebrow?: string;
};

type PartnerCardProps = {
  name: string;
  intro: string;
  details: PartnerDetail[];
  logoSrc?: string;
  expandImageSrc?: string;
  expandImageSrcSecondary?: string;
  expandImagePosition?: string;
  expandImagePositionSecondary?: string;
  websiteUrl?: string;
  websiteLabel?: string;
  websiteIntro?: string;
  accentColor?: string;
};

const renderParagraphs = (text: string | string[], className: string) => {
  const paragraphs = Array.isArray(text) ? text : [text];
  return (
    <div className="space-y-3 sm:space-y-4">
      {paragraphs.map((paragraph, index) => (
        <p key={index} className={className}>
          {paragraph}
        </p>
      ))}
    </div>
  );
};

const PartnerCard = ({
  name,
  intro,
  details,
  logoSrc,
  expandImageSrc,
  expandImageSrcSecondary,
  expandImagePosition,
  expandImagePositionSecondary,
  websiteUrl,
  websiteLabel,
  websiteIntro,
  accentColor = "#7a6df7",
}: PartnerCardProps) => {
  const [primary, secondary, tertiary] = details;
  return (
    <Accordion type="single" collapsible className="relative h-full min-h-[240px] rounded-2xl border border-border/70 bg-[#fafafa] transition-colors duration-300 hover:border-accent/40">
      <AccordionItem value="partner-info" className="border-b-0">
        {logoSrc && (
          <div className="pointer-events-none absolute left-6 top-3 z-10 flex h-20 w-32 items-center justify-start overflow-hidden sm:left-8 sm:top-4 sm:h-24 sm:w-40 lg:left-10 lg:top-5 lg:h-28 lg:w-48">
            <img
              src={logoSrc}
              alt={`${name} logo`}
              className="h-full w-full object-contain object-left"
            />
          </div>
        )}
        <div className="flex min-h-[238px] px-6 pb-6 pt-3 sm:px-8 sm:pb-8 sm:pt-4 lg:px-10 lg:pb-10 lg:pt-5">
          <div className="flex w-full flex-col justify-between gap-6">
            <div className="flex min-w-0 flex-1 flex-col gap-2">
              {logoSrc && <div className="h-20 sm:h-24 lg:h-28" aria-hidden="true" />}
              <div className="min-w-0">
                <p className="max-w-2xl text-sm leading-relaxed text-foreground/65">
                  {intro}
                </p>
              </div>
            </div>
            <AccordionTrigger className="group w-fit rounded-full border border-foreground/20 bg-background px-5 py-2 text-left text-sm font-semibold text-foreground hover:border-accent hover:bg-background hover:text-accent">
              <span className="flex items-center gap-2">
                Lees meer over {name}
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </span>
            </AccordionTrigger>
          </div>
        </div>

        <AccordionContent className="px-6 pb-8 pt-0 sm:px-8 lg:px-10">
          <div className="border-t border-border/60 pt-6 sm:pt-8">
            {primary && (
              <div className="grid items-center gap-6 lg:grid-cols-[1.05fr,1fr] lg:gap-10">
                <div className="order-2 lg:order-none">
                  <span className="mb-0.5 inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-accent">
                    Over de samenwerking
                  </span>
                  <h4 className="mb-3 text-xl font-black text-foreground sm:text-2xl">
                    {name}
                  </h4>
                  {renderParagraphs(
                    primary.text,
                    "text-sm leading-relaxed text-foreground/70",
                  )}
                </div>
                <div
                  className="order-1 aspect-[5/3] w-full overflow-hidden rounded-3xl lg:order-none"
                  style={{ backgroundColor: `${accentColor}1a` }}
                >
                  {expandImageSrc ? (
                    <img
                      src={expandImageSrc}
                      alt={`${name} samenwerking`}
                      className="h-full w-full object-cover"
                      style={expandImagePosition ? { objectPosition: expandImagePosition } : undefined}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-[11px] font-bold uppercase tracking-[0.2em] text-foreground/30">
                      Foto volgt
                    </div>
                  )}
                </div>
              </div>
            )}

            {tertiary && (
              <div className="mx-auto my-12 max-w-3xl text-center sm:my-14 lg:my-16">
                {tertiary.eyebrow && (
                  <span className="mb-0.5 inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-accent">
                    {tertiary.eyebrow}
                  </span>
                )}
                <h4 className="mb-3 text-xl font-black text-foreground sm:text-2xl">
                  {tertiary.title}
                </h4>
                {renderParagraphs(
                  tertiary.text,
                  "text-sm leading-relaxed text-foreground/70",
                )}
              </div>
            )}

            {secondary && (
              <div className="mt-6 grid items-center gap-6 sm:mt-8 lg:grid-cols-[1fr,1.05fr] lg:gap-10">
                <div
                  className="order-1 aspect-[5/3] w-full overflow-hidden rounded-3xl lg:order-none"
                  style={{ backgroundColor: `${accentColor}1a` }}
                >
                  {expandImageSrcSecondary ? (
                    <img
                      src={expandImageSrcSecondary}
                      alt={`${name} samenwerking detail`}
                      className="h-full w-full object-cover"
                      style={expandImagePositionSecondary ? { objectPosition: expandImagePositionSecondary } : undefined}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-[11px] font-bold uppercase tracking-[0.2em] text-foreground/30">
                      Foto volgt
                    </div>
                  )}
                </div>
                <div className="order-2 lg:order-none">
                  <span className="mb-0.5 inline-block text-[11px] font-bold uppercase italic tracking-[0.18em] text-accent">
                    Waarom samen
                  </span>
                  <h4 className="mb-3 text-xl font-black text-foreground sm:text-2xl">
                    {secondary.title}
                  </h4>
                  {renderParagraphs(
                    secondary.text,
                    "text-sm leading-relaxed text-foreground/70",
                  )}
                  {websiteUrl && (
                    <div className="mt-5">
                      {websiteIntro && (
                        <p className="mb-2 text-sm font-semibold text-foreground">
                          {websiteIntro}
                        </p>
                      )}
                      <a
                        href={websiteUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-accent/15 px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-accent hover:text-white"
                      >
                        {websiteLabel ?? websiteUrl}
                        <ArrowRight className="h-4 w-4" />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default PartnerCard;
