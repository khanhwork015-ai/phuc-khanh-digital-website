"use client";

import { useEffect, useState } from "react";
import { MessageSquare } from "lucide-react";

interface FloatingZaloButtonProps {
  label: string;
}

export function FloatingZaloButton({ label }: FloatingZaloButtonProps) {
  const [heroPassed, setHeroPassed] = useState(false);
  const [contactVisible, setContactVisible] = useState(false);

  useEffect(() => {
    const heroEl = document.getElementById("hero-section");
    const contactEl = document.getElementById("lien-he");

    const heroObserver = heroEl
      ? new IntersectionObserver(
          (entries) => {
            const entry = entries[0];
            if (entry) {
              setHeroPassed(!entry.isIntersecting && entry.boundingClientRect.top < 0);
            }
          },
          { threshold: 0.1 }
        )
      : null;

    const contactObserver = contactEl
      ? new IntersectionObserver(
          (entries) => {
            setContactVisible(Boolean(entries[0]?.isIntersecting));
          },
          { threshold: 0.08 }
        )
      : null;

    if (heroEl && heroObserver) {
      heroObserver.observe(heroEl);
    }
    if (contactEl && contactObserver) {
      contactObserver.observe(contactEl);
    }

    return () => {
      heroObserver?.disconnect();
      contactObserver?.disconnect();
    };
  }, []);

  const visible = heroPassed && !contactVisible;

  return (
    <div
      className={`fixed right-5 bottom-5 z-30 transition-[opacity,transform] duration-200 md:right-7 md:bottom-7 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <a
        href="https://zalo.me/0886684778"
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={visible ? 0 : -1}
        aria-hidden={!visible}
        className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-accent px-5 text-sm-scale font-semibold text-accent-fg shadow-lg transition-colors duration-150 hover:bg-accent-hover"
      >
        <MessageSquare className="h-4 w-4" />
        <span>{label}</span>
      </a>
    </div>
  );
}
