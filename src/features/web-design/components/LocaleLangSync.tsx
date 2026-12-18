"use client";

import { useEffect } from "react";
import type { Locale } from "@/messages/types";

export function LocaleLangSync({ locale }: { locale: Locale }) {
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return null;
}
