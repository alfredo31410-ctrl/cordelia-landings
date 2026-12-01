"use client";

import Script from "next/script";
import { FormEvent, useEffect, useRef } from "react";
import { createConfirmationId, persistRegistrationConfirmation, prepareActiveCampaignForm } from "@/app/cordelia-landings/planear-tu-pension/registration-adapter";

export function ActiveCampaignPlanearPensionForm({ formId }: Readonly<{ formId: number | null }>) {
  const hostRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = hostRef.current; if (!host) return;
    const prepare = () => { const form = host.querySelector<HTMLFormElement>("form"); if (form) prepareActiveCampaignForm(form); };
    prepare(); const observer = new MutationObserver(prepare); observer.observe(host, { childList: true, subtree: true }); return () => observer.disconnect();
  }, []);
  if (!formId) return <p className="rounded-2xl bg-[#edf2ed] p-5 text-sm leading-6 text-[#355044]">El formulario de esta clase se conectará aquí antes de publicar la campaña.</p>;
  return <div ref={hostRef} onSubmitCapture={(event: FormEvent<HTMLDivElement>) => { if (event.target instanceof HTMLFormElement && event.target.checkValidity()) persistRegistrationConfirmation(createConfirmationId()); }}><div className={`_form_${formId}`} /><Script id={`activecampaign-form-${formId}`} src={`https://cefincapacitacion.activehosted.com/f/embed.php?id=${formId}`} strategy="afterInteractive" charSet="utf-8" /></div>;
}
