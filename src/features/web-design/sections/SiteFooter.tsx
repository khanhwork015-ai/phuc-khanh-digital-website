import Link from "next/link";
import type { WebDesignDictionary } from "@/messages/types";
import { BrandMark } from "../components/BrandMark";

interface SiteFooterProps {
  dict: WebDesignDictionary;
}

export function SiteFooter({ dict }: SiteFooterProps) {
  const { footer } = dict;

  return (
    <footer className="border-t border-line bg-canvas pt-14 pb-24 md:pb-16">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#top" aria-label={dict.header.homeLabel} className="inline-flex">
              <BrandMark />
            </a>
            <p className="mt-4 max-w-[38ch] text-sm-scale text-fg-2">{footer.tagline}</p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm-scale font-semibold text-fg">{footer.navHeading}</h3>
            <ul className="mt-4 space-y-2.5">
              {dict.header.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm-scale text-fg-2 transition-colors duration-150 hover:text-fg"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-sm-scale font-semibold text-fg">{footer.contactHeading}</h3>
            <ul className="mt-4 space-y-2.5 text-sm-scale text-fg-2">
              <li>
                <a
                  href="https://zalo.me/0886684778"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent transition-colors duration-150 hover:text-accent-hover"
                >
                  Zalo: 0886 684 778
                </a>
              </li>
              <li>
                <a href="tel:0886684778" className="hover:text-fg">
                  0886 684 778
                </a>
              </li>
              <li>
                <a href="mailto:phuckhanhdigital@gmail.com" className="break-all hover:text-fg">
                  phuckhanhdigital@gmail.com
                </a>
              </li>
              <li className="text-fg-3">{dict.trust.address}</li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-sm-scale font-semibold text-fg">{footer.legalHeading}</h3>
            <ul className="mt-4 space-y-2.5 text-sm-scale text-fg-2">
              <li>
                <Link href="/chinh-sach-bao-mat" className="hover:text-fg">
                  {footer.privacyLink}
                </Link>
              </li>
              <li>
                <Link href={dict.otherLocalePath} className="hover:text-fg">
                  {dict.locale === "vi" ? "English version" : "Tiếng Việt"}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-line pt-6 text-sm-scale text-fg-3">
          <p>{footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
