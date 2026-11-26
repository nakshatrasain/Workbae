import { site } from "@/content/site";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { StickyBar } from "@/components/StickyBar";
import { Reveals } from "@/components/Reveals";
import { HeroFloors } from "@/components/sections/HeroFloors";
import { Plans } from "@/components/sections/Plans";
import { Amenities } from "@/components/sections/Amenities";
import { DayStrip } from "@/components/sections/DayStrip";
import { Community } from "@/components/sections/Community";
import { Testimonials } from "@/components/sections/Testimonials";
import { Location } from "@/components/sections/Location";
import { Enquiry } from "@/components/sections/Enquiry";
import { Faq } from "@/components/sections/Faq";

export default function Home() {
  const a = site.address;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site.url}/#business`,
    name: site.name,
    description: site.seo.description,
    url: site.url,
    image: `${site.url}/og.jpg`,
    telephone: `+${site.contact.whatsapp}`,
    email: site.contact.email,
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${a.line1}, ${a.line2}`,
      addressLocality: a.city,
      addressRegion: a.state,
      postalCode: a.postcode,
      addressCountry: "IN",
    },
    geo: { "@type": "GeoCoordinates", latitude: a.geo.lat, longitude: a.geo.lng },
    hasMap: a.mapsUrl,
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: site.hours.days, opens: site.hours.opens, closes: site.hours.closes },
    ],
    sameAs: [`https://instagram.com/${site.contact.instagram}`],
  };

  return (
    <>
      <a href="#enquire" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-nav focus:rounded-full focus:bg-accent focus:px-3 focus:py-1 focus:text-accent-on">
        Skip to enquiry form
      </a>
      <Nav />
      <main>
        <HeroFloors />
        <Plans />
        <Amenities />
        <DayStrip />
        <Community />
        <Testimonials />
        <Location />
        <Enquiry />
        <Faq />
      </main>
      <Footer />
      <StickyBar />
      <Reveals />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
