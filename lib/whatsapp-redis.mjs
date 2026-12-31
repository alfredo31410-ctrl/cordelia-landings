export function redisConfig(env = process.env) {
  const pairs = [
    [env.UPSTASH_REDIS_REST_URL, env.UPSTASH_REDIS_REST_TOKEN],
    [env.KV_REST_API_URL, env.KV_REST_API_TOKEN],
  ];
  for (const [url, token] of pairs) {
    if (url && token) {
      if (new URL(url).protocol !== "https:") throw new Error("Redis requiere HTTPS");
      return { url, token };
    }
  }
  if (pairs.flat().some(Boolean)) throw new Error("Par de variables Redis incompleto");
  return null;
}

export async function command(config, args) {
  const response = await fetch(config.url, {
    method: "POST",
    headers: { Authorization: "Bearer " + config.token, "Content-Type": "application/json" },
    body: JSON.stringify(args),
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(3000),
  });
  if (!response.ok) throw new Error("Redis HTTP " + response.status);
  const data = await response.json();
  if (data.error) throw new Error("Redis rechazó el comando");
  return data.result;
}

export async function increment(config, key) {
  const result = await command(config, ["INCR", key]);
  if (!Number.isSafeInteger(result) || result < 1) throw new Error("Contador inválido");
  return result;
}

export async function probe(config) {
  const key = "cordelia:probe:" + crypto.randomUUID();
  if (await command(config, ["SET", key, "0", "EX", "60", "NX"]) !== "OK") return false;
  return await increment(config, key) === 1;
}
