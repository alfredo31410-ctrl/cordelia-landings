"use client";

import { useEffect, useRef } from "react";
import { initializeMetaPixel, trackMetaCustomEventImmediate, trackMetaEvent } from "@/lib/tracking/meta-pixel";
import { getStoredTraffic } from "@/lib/tracking/utm";
import { landingConfig as config } from "../config";
import { consumeRegistrationConfirmation, trackConfirmedLead } from "../registration-adapter";
import { Brand, Schedule } from "../shared";

export default function Gracias() {
  const tracked = useRef(false);
  useEffect(() => {
    if (tracked.current) return;
    tracked.current = true;
    initializeMetaPixel(undefined, { trackPageView: false });
    trackMetaEvent("PageView");
    if (new URLSearchParams(location.search).get("ac_success") !== "1") return;
    const id = consumeRegistrationConfirmation();
    if (id) trackConfirmedLead(id);
  }, []);

  return (
    <main className="min-h-screen bg-white text-[#141312]">
      <section className="bg-[#100d0b] bg-[linear-gradient(110deg,#0e0b09_0%,#242220_50%,#605e5c_100%)] px-5 text-white">
        <div className="mx-auto max-w-6xl">
          <header className="flex items-center justify-between border-b border-white/15 py-3">
            <Brand />
            <span className="text-neutral-200">Clase en línea</span>
          </header>
          <div className="grid gap-6 py-7 sm:py-12 lg:grid-cols-[1.15fr_1fr] lg:gap-x-16 lg:py-24">
            <div className="lg:self-end">
              <p className="text-sm font-bold tracking-[.13em] text-[#f0c653]">PASO 2 DE 2 · ASESOR EN PENSIONES</p>
              <h1 className="my-4 font-serif text-[clamp(2.35rem,5vw,4.5rem)] leading-[1.04] tracking-tight">
                Tu registro aún <span className="text-[#f0c653]">no está completo.</span>
              </h1>
              <p className="max-w-lg text-lg leading-snug text-neutral-200 sm:text-xl">
                Ya enviaste tus datos. Solo te falta <strong className="text-white">unirte al grupo de WhatsApp</strong> de la clase.
              </p>
            </div>
            <div className="rounded-3xl bg-white p-5 text-[#141312] shadow-2xl sm:p-9 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
              <h2 className="font-serif text-3xl leading-tight sm:text-4xl">Únete ahora</h2>
              <p className="my-4 text-lg leading-snug">En el grupo compartiremos <strong>el enlace para entrar a la clase en vivo</strong> y los recordatorios.</p>
              <form method="post" action="/cordelia-landings/asesor-en-pensiones/gracias/grupo"
                onSubmit={() => trackMetaCustomEventImmediate("JoinGroupIntent", {
                  content_name: config.session.title, content_category: config.category, ...getStoredTraffic(),
                })}>
                <button type="submit" className="w-full cursor-pointer rounded-xl bg-[#daab24] px-4 py-4 font-bold text-[#141312] shadow-lg transition hover:bg-[#efc445] focus-visible:outline-2 focus-visible:outline-offset-4">
                  ENTRAR AL GRUPO DE WHATSAPP
                </button>
              </form>
              <p className="mt-5 border-t border-neutral-200 pt-4 leading-snug">
                Cuando se abra WhatsApp, pulsa <strong>«Unirme al grupo»</strong> para completar tu registro.
              </p>
            </div>
            <div className="border-t border-white/20 pt-5 lg:col-start-1">
              <p className="mb-2 text-lg">Clase gratuita con Emmanuel Mendez Luna</p>
              <Schedule />
            </div>
          </div>
        </div>
      </section>
      <footer className="mx-auto max-w-4xl px-6 py-9 text-center text-base">
        Contenido educativo. Las cifras son estimaciones. El IMSS determina cada pensión. Cordelia es independiente del IMSS y del gobierno.
      </footer>
    </main>
  );
}
