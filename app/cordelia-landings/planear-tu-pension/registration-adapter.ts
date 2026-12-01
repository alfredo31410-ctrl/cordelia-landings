"use client";

import { trackMetaEvent } from "@/lib/tracking/meta-pixel";
import { getStoredTraffic, type TrafficData } from "@/lib/tracking/utm";
import { landingConfig } from "./config";

const pendingKey = "cordelia_planear_tu_pension_pending_confirmation";
const confirmedKey = "cordelia_planear_tu_pension_confirmed_form_submission";

export function createConfirmationId() {
  return `ptp-${typeof crypto.randomUUID === "function" ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`}`;
}

export function persistRegistrationConfirmation(id: string) {
  try { sessionStorage.setItem(pendingKey, JSON.stringify({ id, createdAt: Date.now() })); return true; } catch { return false; }
}

export function consumeRegistrationConfirmation() {
  try {
    const raw = sessionStorage.getItem(pendingKey); sessionStorage.removeItem(pendingKey);
    if (!raw) return null;
    const pending = JSON.parse(raw) as { id?: unknown; createdAt?: unknown };
    const age = Date.now() - Number(pending.createdAt);
    return typeof pending.id === "string" && age >= 0 && age <= 30 * 60 * 1000 ? pending.id : null;
  } catch { return null; }
}

export function prepareActiveCampaignForm(form: HTMLFormElement) {
  const attribution = getStoredTraffic();
  const fields: ReadonlyArray<readonly [keyof TrafficData, string]> = [["utm_source", "7"], ["utm_medium", "8"], ["utm_campaign", "9"], ["utm_content", "10"], ["utm_term", "11"]];
  for (const [name, id] of fields) {
    const field = form.elements.namedItem(`field[${id}]`) ?? form.elements.namedItem(name);
    if (attribution[name] && field instanceof HTMLInputElement && !field.value) field.value = attribution[name];
  }
}

export function trackConfirmedLead(confirmationId: string) {
  try { if (sessionStorage.getItem(confirmedKey) === confirmationId) return false; sessionStorage.setItem(confirmedKey, confirmationId); } catch {}
  trackMetaEvent("Lead", { content_name: landingConfig.session.title, content_category: "Clase gratuita de retiro privado", status: "form_confirmed", value: 0, currency: "MXN", ...getStoredTraffic() }, { eventID: confirmationId });
  return true;
}
