"use client";

import { useEffect, useState } from "react";

const CONSENT_STORAGE_KEY = "msk-assistant-consent";

export function ConsentModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const consentGiven = window.localStorage.getItem(CONSENT_STORAGE_KEY);

    if (!consentGiven) {
      setIsOpen(true);
    }
  }, []);

  const handleAccept = () => {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, "true");
    setIsOpen(false);
  };

  const handleDecline = () => {
    window.localStorage.removeItem(CONSENT_STORAGE_KEY);
    setIsOpen(true);
    alert("You must consent to continue using this assistant.");
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
        <h2 className="text-xl font-semibold text-gray-900">
          Informed Consent Required
        </h2>
        <p className="mt-4 text-sm text-gray-600">
          This assistant is an educational aid and cannot replace professional
          medical care. By proceeding, you confirm you understand this is not a
          substitute for real-world clinical judgement and that no diagnosis or
          treatment is being provided.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={handleDecline}
            className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            onClick={handleAccept}
            className="rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            I Understand
          </button>
        </div>
      </div>
    </div>
  );
}
