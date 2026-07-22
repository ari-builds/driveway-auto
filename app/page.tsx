import Hero from "@/components/Hero";
import Gallery from "@/components/Gallery";
import Services from "@/components/Services";
import Reviews from "@/components/Reviews";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import content from "../data/content.json";

export default function Home() {
  return (
    <>
      <Hero hero={content.hero} business={content.business} />
      <Gallery images={content.gallery} />
      <Services services={content.services} />
      <Reviews reviews={content.reviews} />
      <FAQ items={content.faq} />
      <Contact business={content.business} contact={content.contact} />
      <Footer business={content.business} />
    </>
  );
}
