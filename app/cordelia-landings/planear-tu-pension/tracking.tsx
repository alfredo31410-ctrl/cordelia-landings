"use client";

export function LandingCta({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <button
      type="button"
      onClick={() => document.getElementById("formulario-registro")?.scrollIntoView({ behavior: "smooth", block: "center" })}
      className="rounded-full bg-[#d99b32] px-7 py-4 text-sm font-black tracking-wide text-[#102820] shadow-lg transition hover:bg-[#efb247]"
    >
      {children}
    </button>
  );
}
