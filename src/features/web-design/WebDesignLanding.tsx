import type { WebDesignDictionary } from "@/messages/types";
import { FloatingZaloButton } from "./components/FloatingZaloButton";
import { LocaleLangSync } from "./components/LocaleLangSync";
import { SiteHeader } from "./components/SiteHeader";
import { ContactSection } from "./sections/ContactSection";
import { DeliverablesSection } from "./sections/DeliverablesSection";
import { FaqSection } from "./sections/FaqSection";
import { HeroSection } from "./sections/HeroSection";
import { InteractiveAuditSection } from "./sections/InteractiveAuditSection";
import { ProblemSection } from "./sections/ProblemSection";
import { ProcessSection } from "./sections/ProcessSection";
import { ServiceFitSection } from "./sections/ServiceFitSection";
import { SiteFooter } from "./sections/SiteFooter";
import { TrustSection } from "./sections/TrustSection";

interface WebDesignLandingProps {
  dict: WebDesignDictionary;
}

export function WebDesignLanding({ dict }: WebDesignLandingProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: "Phúc Khánh Digital",
        url: "https://phuckhanh.digital",
        email: "phuckhanhdigital@gmail.com",
        telephone: "+84886684778",
        address: {
          "@type": "PostalAddress",
          streetAddress: "177 Ngô Quyền, Phường An Xuyên",
          addressLocality: "Cà Mau",
          addressCountry: "VN"
        }
      },
      {
        "@type": "Service",
        name: dict.meta.title,
        description: dict.meta.description,
        provider: {
          "@type": "Organization",
          name: "Phúc Khánh Digital"
        },
        areaServed: "VN",
        url: `https://phuckhanh.digital${dict.canonicalPath}`
      }
    ]
  };

  return (
    <div id="top" className="min-h-screen bg-canvas text-fg">
      <LocaleLangSync locale={dict.locale} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader dict={dict} />
      <main>
        <HeroSection dict={dict} />
        <ProblemSection dict={dict} />
        <InteractiveAuditSection dict={dict} />
        <ServiceFitSection dict={dict} />
        <DeliverablesSection dict={dict} />
        <ProcessSection dict={dict} />
        <TrustSection dict={dict} />
        <FaqSection dict={dict} />
        <ContactSection dict={dict} />
      </main>
      <SiteFooter dict={dict} />
      <FloatingZaloButton label={dict.footer.floatingZalo} />
    </div>
  );
}
