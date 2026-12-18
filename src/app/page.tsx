import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Highlights } from "@/components/Highlights";
import { About } from "@/components/About";
import { Programs } from "@/components/Programs";
import { Method } from "@/components/Method";
import { Schedule } from "@/components/Schedule";
import { Batches } from "@/components/Batches";
import { Testimonials } from "@/components/Testimonials";
import { FreeSeminar } from "@/components/FreeSeminar";
import { Challenge } from "@/components/Challenge";
import { Seminars } from "@/components/Seminars";
import { Gallery } from "@/components/Gallery";
import { FAQ } from "@/components/FAQ";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { MobileActionBar } from "@/components/MobileActionBar";
import { SeminarPopup } from "@/components/SeminarPopup";
import { resolvePhoto } from "@/components/ui/Photo";
import { getContent } from "@/lib/content";
import { allCoursesLd, faqLd, jsonLdScript, organizationLd } from "@/lib/seo";
import { photos } from "@/lib/site";

/** Refresh every 5 minutes, so Google Sheet edits show up and past batches drop off without a rebuild. */
export const revalidate = 300;

export default async function Home() {
  const { today, batches, fees, testimonials, faqs } = await getContent();
  const ld = jsonLdScript([...organizationLd(), ...allCoursesLd(fees, batches), faqLd(faqs)]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />
      <Navbar />
      <main>
        <Hero />
        <Highlights />
        <About />
        <Programs fees={fees} />
        <Method />
        <Schedule feesPublished={Boolean(fees.online || fees.physical)} />
        <Batches batches={batches} fees={fees} today={today} />
        <Testimonials testimonials={testimonials} />
        <FreeSeminar />
        <Challenge />
        <Seminars />
        <Gallery />
        <FAQ faqs={faqs} />
        <Contact batches={batches} />
      </main>
      <Footer />
      <WhatsAppFab />
      <MobileActionBar />
      <SeminarPopup poster={resolvePhoto(photos.poster)} />
    </>
  );
}
