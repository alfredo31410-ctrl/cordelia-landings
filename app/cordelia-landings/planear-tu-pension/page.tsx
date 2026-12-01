import type { Metadata } from "next";
import Image from "next/image";
import { ActiveCampaignPlanearPensionForm } from "@/components/forms/ActiveCampaignPlanearPensionForm";
import { CampaignTracking } from "./campaign-tracking";
import { landingConfig } from "./config";
import { LandingCta } from "./tracking";

export const metadata: Metadata = { title: landingConfig.title, description: landingConfig.description };

const takeaways = [
  ["Tu número", "Calcula una meta de retiro realista y detecta la diferencia entre lo que necesitas y lo que hoy estás construyendo."],
  ["Tus opciones", "Entiende, sin tecnicismos, cómo se relacionan el ahorro a largo plazo, los planes de retiro y la protección."],
  ["Tu siguiente paso", "Mira tres situaciones reales y sal con preguntas claras para tomar mejores decisiones desde este mes."],
] as const;

export default function PlanearTuPensionLanding() {
  const { session } = landingConfig;
  return <main className="overflow-hidden bg-[#f7f8f5] text-[#102820]"><CampaignTracking />
    <section className="relative isolate overflow-hidden bg-[#102820] px-6 py-10 text-white sm:px-10 sm:py-16">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_88%_18%,#39715b_0,transparent_33%),radial-gradient(circle_at_12%_95%,#254a3c_0,transparent_38%)]" />
      <div className="mx-auto max-w-6xl"><div className="inline-flex items-center gap-3"><span className="h-px w-8 bg-[#d99b32]" /><div><p className="text-xl font-black tracking-tight">CORDELIA</p><p className="text-[10px] font-semibold tracking-[.16em] text-[#d7e2d7]">PENSIONES Y ENTRENAMIENTO</p></div></div>
        <div className="mt-12 grid items-end gap-8 lg:grid-cols-[1fr_.56fr]"><div className="max-w-4xl"><p className="font-bold tracking-[.17em] text-[#f4c56e]">CLASE GRATUITA · EN VIVO</p><h1 className="mt-4 text-5xl font-black leading-[.94] tracking-tight sm:text-7xl">Empieza a planear<br /><span className="text-[#f4c56e]">tu pensión.</span></h1><p className="mt-6 max-w-2xl text-lg leading-8 text-[#e5eee6] sm:text-xl">Entiende cuánto podrías necesitar para vivir como quieres y qué puedes hacer, por tu cuenta, para construir un retiro más tranquilo.</p>
          <div className="mt-8 flex flex-wrap gap-x-7 gap-y-2 border-l-2 border-[#d99b32] pl-5 font-bold"><p>{session.date}</p><p>{session.time}</p><p className="text-[#d7e2d7]">En línea · Para público general</p></div><div className="mt-9"><LandingCta>QUIERO MI LUGAR GRATIS</LandingCta></div></div>
          <aside className="relative mx-auto w-full max-w-sm self-end"><div className="absolute inset-x-3 bottom-5 top-16 rounded-[2rem] bg-[#e5eee6]/15" /><Image src="/cordelia-landings/planear-tu-pension/maria-luisa-martinez-diaz.png" alt="María Luisa Martínez Díaz, instructora de la clase" width={1024} height={1536} unoptimized className="relative mx-auto h-auto w-full drop-shadow-2xl" priority /><div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/15 bg-[#102820]/90 p-4 text-center backdrop-blur"><p className="text-xs font-bold tracking-[.16em] text-[#f4c56e]">IMPARTE</p><p className="mt-1 font-black">María Luisa Martínez Díaz</p><p className="mt-1 text-sm text-[#d7e2d7]">Especialista en retiro privado</p></div></aside></div>
      </div>
    </section>
    <section className="border-b border-[#dbe4db] bg-white px-6 py-7"><div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 text-center font-bold md:flex-row md:text-left"><p className="text-[#18372b]">{session.title}</p><p className="text-[#6c5122]">MARTES 08 DE DICIEMBRE · 11:00 A. M.</p></div></section>
    <section className="mx-auto max-w-6xl px-6 py-16 sm:py-20"><div className="max-w-3xl"><p className="font-bold tracking-[.17em] text-[#4c8067]">UNA CLASE PARA EMPEZAR CON CLARIDAD</p><h2 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">No necesitas saber de finanzas para empezar a decidir mejor.</h2><p className="mt-5 text-lg leading-8 text-[#52645a]">Si has pensado “luego veo lo de mi pensión”, esta clase te ayuda a convertir esa duda en un plan sencillo. Verás ejemplos de personas de 30, 45 y 55 años para reconocer dónde podrías estar hoy.</p></div>
      <div className="mt-10 grid gap-5 md:grid-cols-3">{takeaways.map(([title, description], index) => <article key={title} className="rounded-3xl border border-[#d9e3da] bg-white p-7 shadow-sm"><span className="text-sm font-black text-[#b57612]">0{index + 1}</span><h3 className="mt-5 text-2xl font-extrabold">{title}</h3><p className="mt-4 leading-7 text-[#52645a]">{description}</p></article>)}</div>
    </section>
    <section id="registro" className="scroll-mt-8 bg-[#e5eee6] px-6 py-16 sm:py-20"><div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[.85fr_1.15fr]"><div><p className="font-bold tracking-[.17em] text-[#4c8067]">RESERVA TU LUGAR</p><h2 className="mt-4 text-4xl font-black leading-tight">Tu primer paso puede ser entender tu punto de partida.</h2><p className="mt-5 text-lg leading-8 text-[#52645a]">Regístrate gratis para asistir en vivo, hacer tus preguntas y recibir los materiales de la sesión.</p><div className="mt-8 border-l-2 border-[#b57612] pl-5 font-semibold"><p>{session.date}</p><p>{session.time}</p><p className="mt-2 text-[#52645a]">En vivo · En línea · Sin costo</p></div></div><div id="formulario-registro" className="scroll-mt-8 rounded-3xl bg-white p-6 shadow-xl sm:p-8"><h3 className="text-2xl font-black">Regístrate a la clase gratuita</h3><p className="mt-2 text-[#52645a]">Completa tus datos para recibir las indicaciones de acceso.</p><div className="mt-6"><ActiveCampaignPlanearPensionForm formId={landingConfig.activeCampaignFormId} /></div></div></div></section>
  </main>;
}
