import { siteContent } from "@/content/site-content";
import {
  CaseStudiesSection,
  FaqSection,
  FinalCtaSection,
  FreeForBrandsSection,
  HeroSection,
  NetworkSection,
  ProcessSection,
  ServicesSection,
  StatsSection,
} from "@/components/home-sections";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: siteContent.faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function HomePage() {
  return (
    <main id="main-content">
      <HeroSection />
      <StatsSection />
      <FreeForBrandsSection />
      <NetworkSection />
      <CaseStudiesSection />
      <ServicesSection />
      <ProcessSection />
      <FaqSection />
      <FinalCtaSection />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }} />
    </main>
  );
}
