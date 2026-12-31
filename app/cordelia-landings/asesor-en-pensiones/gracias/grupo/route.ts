import { increment, redisConfig } from "@/lib/whatsapp-redis.mjs";

const groups = [
  "https://chat.whatsapp.com/KFrwHJLHu4xLTyYr3h1stB",
  "https://chat.whatsapp.com/Hg8RU9GMIzh1UutZGhXqdi",
];
const blockSize = 200;
const local = globalThis as typeof globalThis & { cordeliaCO10Clicks?: number };

async function nextClick(): Promise<number> {
  const config = redisConfig();
  if (!config && process.env.NODE_ENV === "development") {
    local.cordeliaCO10Clicks = (local.cordeliaCO10Clicks ?? 0) + 1;
    return local.cordeliaCO10Clicks;
  }
  if (!config) throw new Error("Missing Redis configuration");
  const stage = process.env.VERCEL_ENV || process.env.NODE_ENV;
  return increment(config, "cordelia:co10:2027-01:whatsapp:" + stage);
}

export async function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") {
    return new Response(null, { status: 403 });
  }
  let index = 0;
  try {
    const click = await nextClick();
    index = Math.floor((click - 1) / blockSize) % groups.length;
  } catch {
    // Mantener el acceso a la clase si el contador no está disponible.
    console.error("CO-10: contador de WhatsApp no disponible. Se usó el grupo 1.");
  }
  return new Response(null, {
    status: 303,
    headers: { Location: groups[index], "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" },
  });
}
