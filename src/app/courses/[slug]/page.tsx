import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, ChevronRight, Clock, MapPin, MonitorPlay, School, Ticket, Users } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Batches } from "@/components/Batches";
import { FAQ } from "@/components/FAQ";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { MobileActionBar } from "@/components/MobileActionBar";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppIcon } from "@/components/ui/icons";
import { getContent } from "@/lib/content";
import { courseLd, faqLd, jsonLdScript, orgId } from "@/lib/seo";
import { curriculum, programs, schedule, site, whatsappLink } from "@/lib/site";

/** Same 5-minute refresh as the home page. */
export const revalidate = 300;
export const dynamicParams = false;

const icons = { online: MonitorPlay, physical: Users, seminar: Ticket, schools: School } as const;

export function generateStaticParams() {
  return programs.map((p) => ({ slug: p.slug }));
}

function findProgram(slug: string) {
  return programs.find((p) => p.slug === slug);
}

export async function generateMetadata({ params }: PageProps<"/courses/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = findProgram(slug);
  if (!p) return {};
  const title = p.id === "physical" ? "Spoken English Class in Malabe" : p.title;
  return {
    title,
    description: p.summary,
    alternates: { canonical: `/courses/${p.slug}` },
    openGraph: {
      type: "website",
      url: `/courses/${p.slug}`,
      title: `${title} | ${site.fullName}`,
      description: p.summary,
      images: [{ url: "/images/ruwan-banner.jpg", width: 1600, height: 608, alt: site.fullName }],
    },
  };
}

export default async function CoursePage({ params }: PageProps<"/courses/[slug]">) {
  const { slug } = await params;
  const p = findProgram(slug);
  if (!p) notFound();

  const { today, batches, fees, faqs } = await getContent();
  const Icon = icons[p.id];
  const fee = fees[p.id];
  const times = "scheduleKey" in p ? schedule[p.scheduleKey] : undefined;
  const batchCourse = p.id === "online" || p.id === "physical" ? p.id : undefined;

  const ld = jsonLdScript([
    courseLd(p, fees, batches),
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Courses", item: `${site.url}/#courses` },
        { "@type": "ListItem", position: 3, name: p.title, item: `${site.url}/courses/${p.slug}` },
      ],
    },
    { "@type": "EducationalOrganization", "@id": orgId, name: site.fullName, url: site.url },
    faqLd(faqs),
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />
      <Navbar />
      <main>
        {/* Header */}
        <section id="top" className="relative isolate overflow-hidden bg-soft pt-28 pb-16 sm:pt-36 sm:pb-24">
          <div className="absolute -top-32 right-[-8%] -z-10 h-[32rem] w-[32rem] rounded-full bg-primary/10 blur-[110px]" />
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <nav aria-label="Breadcrumb">
                <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
                  <li className="flex items-center gap-1.5">
                    <Link href="/" className="hover:text-primary">
                      Home
                    </Link>
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden />
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Link href="/#courses" className="hover:text-primary">
                      Courses
                    </Link>
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden />
                  </li>
                  <li aria-current="page" className="font-medium text-fg">
                    {p.title}
                  </li>
                </ol>
              </nav>

              <Reveal>
                <p className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary-soft px-3 py-1 text-sm font-semibold text-primary">
                  <Icon className="h-4 w-4" /> {p.tag}
                </p>
                <h1 className="mt-4 font-heading text-4xl leading-[1.1] font-extrabold tracking-tight text-fg sm:text-5xl">
                  {p.title}
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{p.intro}</p>
              </Reveal>

              <Reveal delay={0.1} className="mt-8 flex flex-col gap-3 sm:flex-row">
                {batchCourse ? (
                  <ButtonLink href="#batches" className="px-7 py-4 text-base">
                    See upcoming batches <ArrowRight className="h-4 w-4" />
                  </ButtonLink>
                ) : (
                  <ButtonLink href={whatsappLink(p.message)} external className="px-7 py-4 text-base">
                    <WhatsAppIcon className="h-5 w-5" /> {p.cta}
                  </ButtonLink>
                )}
                <ButtonLink href="#contact" variant="outline" className="px-7 py-4 text-base">
                  Send an enquiry
                </ButtonLink>
              </Reveal>
            </div>

            <Reveal delay={0.15} className="lg:col-span-4">
              <div className="rounded-3xl border border-line bg-card p-6 shadow-lift sm:p-7">
                <p className="text-sm font-semibold text-muted">Course fee</p>
                <p className="mt-1 font-heading text-3xl font-bold text-fg">{fee?.amount ?? "Ask for fees"}</p>
                {fee?.note && <p className="mt-1 text-sm text-muted">{fee.note}</p>}
                {!fee && (
                  <p className="mt-2 text-sm text-muted">
                    Call or WhatsApp{" "}
                    <a href={`tel:${site.phone.tel}`} className="font-semibold text-primary hover:underline">
                      {site.phone.display}
                    </a>{" "}
                    for the current fee.
                  </p>
                )}
                <a
                  href={whatsappLink(p.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-primary-soft px-6 py-3.5 text-sm font-semibold text-primary transition hover:bg-brand hover:text-on-primary"
                >
                  <WhatsAppIcon className="h-4 w-4" /> Ask on WhatsApp
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* What's included + class times */}
        <section className="bg-bg py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading eyebrow="What you get" title="What's included" />
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {p.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-3 rounded-2xl border border-line bg-card p-4 text-[15px] text-fg">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary-soft text-primary">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {pt}
                  </li>
                ))}
              </ul>
            </div>

            {times && (
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-3xl border border-line bg-card shadow-soft">
                  <div className="border-b border-line px-6 py-5">
                    <h2 className="font-heading text-xl font-bold text-fg">{times.title}</h2>
                    <p className="mt-1 text-sm text-muted">{times.detail}</p>
                  </div>
                  <ul className="divide-y divide-line">
                    {times.options.map((o) => (
                      <li key={o.days} className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
                        <span className="font-heading font-bold text-fg">{o.days}</span>
                        <span className="flex items-center gap-2 rounded-full bg-primary-soft px-3.5 py-1.5 text-sm font-semibold text-primary">
                          <Clock className="h-4 w-4" /> {o.time}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="flex items-start gap-2 border-t border-line bg-soft/60 px-6 py-4 text-sm text-muted">
                    {p.id === "physical" && <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />}
                    {times.note}
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Curriculum, for the two 3-month courses */}
        {batchCourse && (
          <section className="bg-soft py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
              <SectionHeading
                eyebrow="Curriculum"
                title="What you'll work on over 3 months"
                intro="Explained in Sinhala, practised out loud in English, in every class."
              />
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {curriculum.map((c, i) => (
                  <Reveal key={c.title} delay={i * 0.05}>
                    <div className="h-full rounded-3xl border border-line bg-card p-6 shadow-soft">
                      <h3 className="font-heading text-lg font-bold text-fg">{c.title}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-muted">{c.body}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )}

        {batchCourse && <Batches batches={batches} fees={fees} today={today} course={batchCourse} />}

        <FAQ faqs={faqs} />
        <Contact batches={batches} defaultInterest={p.id} />

        {/* Other courses */}
        <section className="border-t border-line bg-bg py-12">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-5 sm:px-8">
            <span className="text-sm font-semibold text-muted">Other courses:</span>
            {programs
              .filter((o) => o.id !== p.id)
              .map((o) => (
                <Link
                  key={o.id}
                  href={`/courses/${o.slug}`}
                  className="rounded-full border border-line bg-card px-4 py-2 text-sm font-medium text-fg transition hover:border-primary hover:text-primary"
                >
                  {o.title}
                </Link>
              ))}
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFab />
      <MobileActionBar />
    </>
  );
}
