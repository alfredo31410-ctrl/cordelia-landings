import test from "node:test";
import assert from "node:assert/strict";
import { increment, probe, redisConfig } from "../lib/whatsapp-redis.mjs";

const url = "https://example.invalid";
const config = { url, token: "test" };

test("acepta pares completos y nunca mezcla credenciales", () => {
  assert.equal(redisConfig({}), null);
  assert.deepEqual(redisConfig({ KV_REST_API_URL: url, KV_REST_API_TOKEN: "test" }), config);
  assert.deepEqual(redisConfig({ UPSTASH_REDIS_REST_URL: url, UPSTASH_REDIS_REST_TOKEN: "test" }), config);
  assert.throws(() => redisConfig({ KV_REST_API_URL: url, UPSTASH_REDIS_REST_TOKEN: "test" }));
});

test("la prueba escribe solo en una clave temporal", async t => {
  const calls = [];
  t.mock.method(globalThis, "fetch", async (endpoint, opts) => {
    assert.equal(endpoint, url);
    assert.equal(opts.headers.Authorization, "Bearer test");
    calls.push(JSON.parse(opts.body));
    return Response.json({ result: calls.length === 1 ? "OK" : 1 });
  });
  assert.equal(await probe(config), true);
  const key = calls[0][1];
  assert.match(key, /^cordelia:probe:/);
  assert.deepEqual(calls, [["SET", key, "0", "EX", "60", "NX"], ["INCR", key]]);
});

test("rechaza errores y conteos inválidos sin repetir INCR", async t => {
  const responses = [new Response(null, {status: 403}), Response.json({result: -1})];
  const request = t.mock.method(globalThis, "fetch", async () => responses.shift());
  await assert.rejects(increment(config, "test"), /403/);
  await assert.rejects(increment(config, "test"), /inválido/);
  assert.equal(request.mock.callCount(), 2);
});
