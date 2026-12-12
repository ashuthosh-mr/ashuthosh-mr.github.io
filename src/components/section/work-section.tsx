/* eslint-disable @next/next/no-img-element */
"use client";
import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { DATA } from "@/data/resume";
import { ChevronDown } from "lucide-react";
import { withBasePath } from "@/lib/utils";

function LogoImage({ src, alt }: { src: string; alt: string }) {
  const [imageError, setImageError] = useState(false);

  if (!src || imageError) {
    return (
      <div className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border bg-muted flex-none" />
    );
  }

  return (
    <img
      src={withBasePath(src)}
      alt={alt}
      className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border overflow-hidden object-contain flex-none"
      onError={() => setImageError(true)}
    />
  );
}

function WorkHeader({
  work,
  expandable,
}: {
  work: (typeof DATA.work)[number];
  expandable: boolean;
}) {
  return (
    <div className="flex items-center gap-x-3 justify-between w-full text-left">
      <div className="flex items-center gap-x-3 flex-1 min-w-0">
        <LogoImage src={work.logoUrl} alt={work.company} />
        <div className="flex-1 min-w-0 gap-0.5 flex flex-col">
          <div className="font-semibold leading-none">{work.company}</div>
          <div className="font-sans text-sm text-muted-foreground">
            {work.title}
          </div>
        </div>
      </div>
      <div className="flex items-center gap-1 text-xs tabular-nums text-muted-foreground text-right flex-none">
        <span>
          {work.start} - {work.end ?? "Present"}
        </span>
        {expandable && (
          <ChevronDown className="h-3.5 w-3.5 shrink-0 -translate-y-0.5 text-muted-foreground/80 -rotate-90 transition-transform duration-200 group-data-[state=open]:rotate-0" />
        )}
      </div>
    </div>
  );
}

export default function WorkSection() {
  return (
    <Accordion type="single" collapsible className="w-full grid gap-6">
      {DATA.work.map((work) =>
        work.description ? (
          <AccordionItem
            key={work.company}
            value={work.company}
            className="w-full border-b-0 grid gap-2"
          >
            <AccordionTrigger className="hover:no-underline p-0 cursor-pointer transition-colors rounded-none group [&>svg]:hidden">
              <WorkHeader work={work} expandable />
            </AccordionTrigger>
            <AccordionContent className="p-0 ml-13 text-xs sm:text-sm text-muted-foreground whitespace-pre-line">
              {work.description}
            </AccordionContent>
          </AccordionItem>
        ) : (
          <div key={work.company} className="w-full grid gap-2">
            <WorkHeader work={work} expandable={false} />
          </div>
        ),
      )}
    </Accordion>
  );
}
