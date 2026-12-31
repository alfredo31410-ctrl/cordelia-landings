import { ActiveCampaignAsesorForm } from "@/components/forms/ActiveCampaignAsesorForm";
import { CampaignTracking } from "./campaign-tracking";
import { landingConfig as config } from "./config";
import { Brand, Schedule } from "./shared";

export const metadata = {
  title: config.session.title + " | Cordelia",
  description: "Clase gratuita en línea con Emmanuel Mendez Luna del equipo de Cordelia. Aprende cómo empezar a asesorar en pensiones con ayuda de una app y un agente de IA.",
};

const topics = [
  ["El papel del asesor", "Por qué hacen falta asesores en 2027 y qué preguntas puedes hacer para entender las necesidades de cada persona."],
  ["La ley en palabras simples", "Verás cómo consultar al agente de inteligencia artificial sobre las modalidades 10 y 40, dos formas de cotizar en el IMSS."],
  ["¿A los 60 o a los 65?", "Con un caso ficticio, usarás las proyecciones de la app para comparar dos edades de retiro y explicar las diferencias."],
];

const questions = [
  ["¿Tiene costo?", "No. La clase es gratuita."],
  ["¿Necesito ser contador?", "No. Puedes empezar sin experiencia en contabilidad ni en pensiones."],
  ["¿Dónde es la clase?", "Es en línea y en vivo. Recibirás el enlace de acceso por WhatsApp."],
  ["¿Van a revisar mi pensión?", "No. La clase es para aprender a asesorar a otras personas. Trabajaremos con un caso ficticio."],
];

function Action() {
  return config.closed ? <p className="text-xl font-bold">Clase finalizada</p> :
    <a href="#registro" className="inline-flex items-center justify-center rounded-xl bg-[#daab24] px-5 py-4 text-base sm:text-lg font-bold text-[#141312] shadow-lg transition hover:bg-[#efc445]">
      REGISTRARME GRATIS
    </a>;
}

function CaseIllustration() {
  return (
    <aside className="relative mx-auto w-full max-w-[430px] self-center rounded-3xl border border-white/25 bg-gradient-to-br from-[#444240] to-[#201f1e] p-7 shadow-2xl sm:p-10">
      <p className="text-sm font-bold tracking-[.18em] text-[#f0c653]">CASO FICTICIO · EN VIVO</p>
      <p className="mt-5 font-serif text-4xl">¿A qué edad conviene pensionarse?</p>
      <svg viewBox="0 0 340 196" aria-hidden="true" className="my-4 w-full">
        {[30,70,110,150].map(y => <path key={y} d={`M0 ${y}H340`} stroke="white" opacity=".14" />)}
        <path d="M0 150 Q80 143 132 101 T304 26" stroke="#daab24" fill="none" strokeWidth="4" />
        {[[132,101,60],[304,26,65]].map(([x,y,age]) => <g key={age}>
          <path d={`M${x} ${y}V156`} stroke="white" strokeDasharray="4 5" />
          <circle cx={x} cy={y} r="15" fill="#daab24" opacity=".2" />
          <circle cx={x} cy={y} r="7" fill="#daab24" />
          <text x={x} y="182" fill="white" textAnchor="middle" fontSize="18">{age} años</text>
        </g>)}
      </svg>
      <p className="border-t border-white/20 pt-5 text-lg text-neutral-200">La app hace la cuenta. Tú ayudas a comparar las opciones.</p>
    </aside>
  );
}

export default function Page() {
  return (
    <main className="bg-white text-lg leading-relaxed text-[#141312]">
      <CampaignTracking />
      <header className="bg-[#100d0b] bg-[linear-gradient(110deg,#0e0b09_0%,#242220_50%,#605e5c_100%)] px-5 text-white">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center justify-between border-b border-white/15 py-3">
            <Brand />
            <span className="text-base text-neutral-200">En línea</span>
          </div>
          <div className="grid gap-12 pt-8 pb-14 lg:grid-cols-[1.4fr_1fr] lg:py-20">
            <div>
              <p className="flex items-center gap-3 text-sm font-bold tracking-[.15em] text-[#f0c653]"><span className="size-2 rounded-full bg-current" />CLASE GRATUITA EN VIVO</p>
              <h1 className="my-5 font-serif text-[clamp(2.4rem,5.1vw,4.65rem)] leading-[1.04] tracking-tight">Asesor en Pensiones: <span className="text-white">la profesión que México va a necesitar</span></h1>
              <p className="mb-6 max-w-xl text-lg leading-snug text-neutral-200 sm:text-xl">Conoce cómo empezar con un agente de inteligencia artificial que resuelve dudas y una app que hace los cálculos.</p>
              <Schedule />
              <div className="mt-6 text-center md:text-left"><Action /></div>
            </div>
            <CaseIllustration />
          </div>
        </div>
      </header>
      <section className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
        <div className="grid gap-8 border-b border-neutral-300 pb-14 md:grid-cols-2">
          <div>
            <h2 className="font-serif text-4xl">¿Te ha pasado?</h2>
            <blockquote className="mt-6 font-serif text-3xl italic text-[#393735]">«¿Cuánto me toca de pensión?»</blockquote>
          </div>
          <p>Alguien te hace esa pregunta y no sabes qué contestar. A veces respondes «eso yo no lo veo». Otras, haces las cuentas a mano y te quedas con dudas. En esta clase verás cómo pasar de esa primera pregunta a una comparación que puedas explicar.</p>
        </div>
        <h2 className="mt-14 font-serif text-4xl">Qué vas a ver en la clase</h2>
        <div className="mt-9 grid gap-9 md:grid-cols-3">
          {topics.map(([title, body], i) => <article key={title}>
            <span className="font-serif text-4xl text-[#595754]">0{i+1}</span>
            <h3 className="my-3 text-xl font-bold">{title}</h3>
            <p>{body}</p>
          </article>)}
        </div>
        {!config.closed && <div className="mt-10 text-center md:text-right"><Action /></div>}
      </section>
      <section className="bg-[#f3f3f2] px-5 py-14">
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2">
          <div><h2 className="mb-4 font-serif text-3xl">¿Es para ti?</h2>
            <p>Si trabajas en contabilidad, derecho o consultoría, o quieres aprender una nueva profesión, puedes empezar aquí. No necesitas experiencia previa.</p></div>
          <div><h2 className="mb-4 font-serif text-3xl">¿Quién imparte la clase?</h2>
            <p>Emmanuel Mendez Luna, del equipo de Cordelia, te guiará paso a paso para consultar al agente de IA, hacer una proyección y explicar las opciones de retiro.</p></div>
        </div>
        {!config.closed && <div className="mt-10 text-center"><Action /></div>}
      </section>
      <section className="mx-auto max-w-3xl px-5 py-16">
        <h2 className="mb-6 font-serif text-4xl">Preguntas frecuentes</h2>
        {questions.map(([q,a]) => <details key={q} className="border-b border-neutral-300 py-5">
          <summary className="cursor-pointer font-bold">{q}</summary><p className="mt-3">{a}</p>
        </details>)}
      </section>
      <section className="bg-[#100d0b] bg-[linear-gradient(110deg,#0e0b09_0%,#242220_50%,#605e5c_100%)] px-5 py-16 text-white">
        <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
          <div>
            <h2 className="mb-6 font-serif text-4xl">Asesor en Pensiones</h2>
            <Schedule />
          </div>
          <div id="registro" className="scroll-mt-8 rounded-2xl bg-white p-7 text-[#141312]">
            {config.closed ? <p className="text-2xl font-bold">Clase finalizada</p> : <>
              <h3 className="mb-3 text-2xl font-bold">Registro gratuito</h3>
              {config.activeCampaignFormId ? <ActiveCampaignAsesorForm formId={config.activeCampaignFormId} /> :
                <p>El registro aún no está disponible.</p>}
              <p className="mt-4 text-base">No compartas tu NSS ni tu CURP.</p>
            </>}
          </div>
        </div>
      </section>
      <footer className="mx-auto max-w-4xl px-6 py-9 text-center text-base">Contenido educativo. Las cifras son estimaciones. El IMSS determina cada pensión. Cordelia es independiente del IMSS y del gobierno.</footer>
    </main>
  );
}
