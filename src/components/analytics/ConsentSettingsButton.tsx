"use client";

import { hasAnyTracker } from "./consent";
import { resetConsent } from "./ConsentManager";

export function ConsentSettingsButton() {
  if (!hasAnyTracker) return null;
  return (
    <button type="button" onClick={resetConsent} className="hover:text-white">
      Cookie settings
    </button>
  );
}
