import { existsSync } from "node:fs";
import { probe, redisConfig } from "../lib/whatsapp-redis.mjs";

try {
  if (existsSync(".env.local")) process.loadEnvFile(".env.local");
  const config = redisConfig();
  if (!config) {
    console.error("Falta el par KV_REST_API_URL y KV_REST_API_TOKEN o UPSTASH_REDIS_REST_URL y UPSTASH_REDIS_REST_TOKEN.");
    process.exitCode = 1;
  } else if (await probe(config)) {
    console.log("Redis OK. Escritura e incremento verificados con una clave temporal de 60 segundos.");
  } else {
    console.error("Redis no confirmó el incremento de prueba.");
    process.exitCode = 1;
  }
} catch {
  console.error("No se pudo verificar Redis. Revisa la URL REST HTTPS, el token de escritura y la conexión.");
  process.exitCode = 1;
}
