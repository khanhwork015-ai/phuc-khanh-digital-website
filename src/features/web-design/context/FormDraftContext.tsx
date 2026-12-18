"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import type { ServiceType } from "@/messages/types";

export interface BriefFormDraft {
  name: string;
  phone: string;
  websiteUrl: string;
  service: ServiceType;
  message: string;
  consent: boolean;
}

const INITIAL_DRAFT: BriefFormDraft = {
  name: "",
  phone: "",
  websiteUrl: "",
  service: "business",
  message: "",
  consent: false
};

interface FormDraftContextValue {
  draft: BriefFormDraft;
  updateField: <K extends keyof BriefFormDraft>(key: K, value: BriefFormDraft[K]) => void;
  resetDraft: () => void;
  selectServiceAndScroll: (service: ServiceType) => void;
}

const FormDraftContext = createContext<FormDraftContextValue | null>(null);

export function FormDraftProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState<BriefFormDraft>(INITIAL_DRAFT);

  const updateField = useCallback(<K extends keyof BriefFormDraft>(key: K, value: BriefFormDraft[K]) => {
    setDraft((prev) => ({
      ...prev,
      [key]: value
    }));
  }, []);

  const resetDraft = useCallback(() => {
    setDraft(INITIAL_DRAFT);
  }, []);

  const selectServiceAndScroll = useCallback((service: ServiceType) => {
    setDraft((prev) => ({
      ...prev,
      service
    }));
    const target = document.getElementById("lien-he");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      const phoneInput = document.getElementById("lead-phone");
      if (phoneInput instanceof HTMLInputElement) {
        window.setTimeout(() => phoneInput.focus({ preventScroll: true }), 420);
      }
    }
  }, []);

  return (
    <FormDraftContext.Provider
      value={{
        draft,
        updateField,
        resetDraft,
        selectServiceAndScroll
      }}
    >
      {children}
    </FormDraftContext.Provider>
  );
}

export function useFormDraft() {
  const ctx = useContext(FormDraftContext);
  if (!ctx) {
    throw new Error("useFormDraft must be used inside FormDraftProvider");
  }
  return ctx;
}
