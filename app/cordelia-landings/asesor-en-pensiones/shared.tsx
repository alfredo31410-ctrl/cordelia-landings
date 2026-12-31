import Image from "next/image";
import { landingConfig } from "./config";

export function Brand() {
  return <div className="inline-block h-[60px] w-[144px] overflow-hidden align-middle">
    <Image unoptimized src="/logos/Logotipo CORDELIA blanco.png" alt="Cordelia" width={144} height={144} className="-mt-[57px]" />
  </div>;
}

export function Schedule() {
  return <div className="text-lg leading-snug">
    <p className="font-bold">{landingConfig.session.date}</p>
    <p>{landingConfig.session.time}</p>
  </div>;
}
