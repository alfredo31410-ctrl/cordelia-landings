type RedisConfig = { url: string; token: string };
export function redisConfig(env?: NodeJS.ProcessEnv): RedisConfig | null;
export function command(config: RedisConfig, args: string[]): Promise<unknown>;
export function increment(config: RedisConfig, key: string): Promise<number>;
export function probe(config: RedisConfig): Promise<boolean>;
