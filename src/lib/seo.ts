/** Structured data (schema.org JSON-LD) shared by the home page and the course pages. */

import { programs, site, socials, type Program } from "./site";
import type { Batch, Faq, Fees } from "./types";

export const orgId = `${site.url}/#org`;

/** "LKR 15,000" → 15000, "Free" → 0. Anything unclear returns undefined so no wrong price is published. */
export function parsePrice(amount: string | undefined): number | undefined {
  if (!amount) return undefined;
  if (/^\s*free\s*$/i.test(amount)) return 0;
  const digits = amount.replace(/,/g, "").match(/\d+(\.\d+)?/g);
  if (!digits || digits.length !== 1) return undefined;
  return Number(digits[0]);
}

export function organizationLd() {
  return [
    {
      "@type": "EducationalOrganization",
      "@id": orgId,
      name: site.fullName,
      url: site.url,
      description: site.description,
      telephone: site.phone.tel,
      address: {
        "@type": "PostalAddress",
        streetAddress: site.location.name,
        addressLocality: site.location.city,
        addressCountry: "LK",
      },
      founder: { "@id": `${site.url}/#ruwan` },
      sameAs: socials.map((s) => s.href),
    },
    {
      "@type": "Person",
      "@id": `${site.url}/#ruwan`,
      name: site.tutor,
      jobTitle: "English Educator & Actor",
      image: `${site.url}/images/ruwan-portrait.jpg`,
      nationality: "Sri Lankan",
      sameAs: socials.map((s) => s.href),
    },
  ];
}

function instanceLd(b: Batch) {
  return {
    "@type": "CourseInstance",
    courseMode: b.course === "online" ? "online" : "onsite",
    startDate: b.startDate,
    courseSchedule: { "@type": "Schedule", repeatFrequency: "P1W", description: `${b.days}, ${b.time}` },
    location:
      b.course === "online"
        ? { "@type": "VirtualLocation", url: site.url }
        : { "@type": "Place", name: site.location.name, address: `${site.location.city}, ${site.location.country}` },
  };
}

export function courseLd(p: Program, fees: Fees, batches: Batch[]) {
  const price = parsePrice(fees[p.id]?.amount);
  const instances = batches.filter((b) => b.course === p.id).map(instanceLd);
  return {
    "@type": "Course",
    "@id": `${site.url}/courses/${p.slug}#course`,
    name: p.title,
    description: p.intro,
    url: `${site.url}/courses/${p.slug}`,
    inLanguage: ["en", "si"],
    provider: { "@id": orgId },
    ...(instances.length ? { hasCourseInstance: instances } : {}),
    ...(price !== undefined
      ? {
          offers: {
            "@type": "Offer",
            category: price === 0 ? "Free" : "Paid",
            price,
            priceCurrency: "LKR",
            availability: "https://schema.org/InStock",
          },
        }
      : {}),
  };
}

export function faqLd(faqs: Faq[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function allCoursesLd(fees: Fees, batches: Batch[]) {
  return programs.map((p) => courseLd(p, fees, batches));
}

/** Escapes "<" so sheet text can never close the script tag. */
export function jsonLdScript(graph: object[]) {
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}
