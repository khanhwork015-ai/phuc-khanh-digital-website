"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import type { WebDesignDictionary } from "@/messages/types";
import type { BriefFormDraft } from "../context/FormDraftContext";

interface ConfirmSubmitDialogProps {
  open: boolean;
  isSubmitting: boolean;
  draft: BriefFormDraft;
  dict: WebDesignDictionary;
  onCancel: () => void;
  onConfirm: () => void;
}

export function ConfirmSubmitDialog({
  open,
  isSubmitting,
  draft,
  dict,
  onCancel,
  onConfirm
}: ConfirmSubmitDialogProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const cancelBtnRef = useRef<HTMLButtonElement | null>(null);
  const { confirmDialog, serviceOptions } = dict.contact.form;

  useEffect(() => {
    if (!open) {
      return;
    }

    cancelBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isSubmitting) {
        event.preventDefault();
        onCancel();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          "button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])"
        );
        if (focusables.length === 0) {
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, isSubmitting, onCancel]);

  if (!open) {
    return null;
  }

  const rows = [
    { label: confirmDialog.nameLabel, value: draft.name.trim() || confirmDialog.emptyValue },
    { label: confirmDialog.phoneLabel, value: draft.phone.trim() },
    { label: confirmDialog.websiteLabel, value: draft.websiteUrl.trim() || confirmDialog.emptyValue },
    { label: confirmDialog.serviceLabel, value: serviceOptions[draft.service] },
    { label: confirmDialog.messageLabel, value: draft.message.trim() || confirmDialog.emptyValue }
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={(event) => {
        if (event.target === event.currentTarget && !isSubmitting) {
          onCancel();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-dialog-title"
        aria-describedby="confirm-dialog-desc"
        className="w-full max-w-lg rounded-2xl border border-line-strong bg-surface p-6 shadow-2xl md:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <h3 id="confirm-dialog-title" className="text-xl font-bold text-fg">
            {confirmDialog.title}
          </h3>
          <button
            type="button"
            disabled={isSubmitting}
            onClick={onCancel}
            aria-label={confirmDialog.closeAria}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line text-fg-2 transition-colors duration-150 hover:border-line-strong hover:text-fg disabled:opacity-50"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p id="confirm-dialog-desc" className="mt-2 text-sm-scale text-fg-2">
          {confirmDialog.description}
        </p>

        <dl className="mt-6 divide-y divide-line rounded-xl border border-line bg-canvas px-4">
          {rows.map((row) => (
            <div key={row.label} className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-3">
              <dt className="text-sm-scale font-medium text-fg-3">{row.label}</dt>
              <dd className="text-sm-scale break-words text-fg sm:col-span-2">{row.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            ref={cancelBtnRef}
            type="button"
            disabled={isSubmitting}
            onClick={onCancel}
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-line-strong bg-elevated px-5 text-sm-scale font-medium text-fg transition-colors duration-150 hover:bg-canvas disabled:opacity-50"
          >
            {confirmDialog.cancelButton}
          </button>
          <button
            type="button"
            disabled={isSubmitting}
            onClick={onConfirm}
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-accent px-5 text-sm-scale font-semibold text-accent-fg transition-colors duration-150 hover:bg-accent-hover disabled:opacity-60"
          >
            {isSubmitting ? confirmDialog.sendingButton : confirmDialog.confirmButton}
          </button>
        </div>
      </div>
    </div>
  );
}
