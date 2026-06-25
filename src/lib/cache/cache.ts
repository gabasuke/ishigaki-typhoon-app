interface CacheEntry<T> {
  data: T;
  expiresAt: number;
}

// サーバーサイドのインメモリキャッシュ（10分TTL）
const cache = new Map<string, CacheEntry<unknown>>();

const DEFAULT_TTL_MS = 10 * 60 * 1000; // 10分

export async function withCache<T>(
  key: string,
  fetcher: () => Promise<T>,
  ttlMs: number = DEFAULT_TTL_MS
): Promise<T> {
  const now = Date.now();
  const entry = cache.get(key) as CacheEntry<T> | undefined;

  if (entry && entry.expiresAt > now) {
    return entry.data;
  }

  const data = await fetcher();
  cache.set(key, { data, expiresAt: now + ttlMs });
  return data;
}

export function invalidateCache(key: string): void {
  cache.delete(key);
}

export function getCacheInfo(key: string): { cached: boolean; expiresAt?: Date } {
  const entry = cache.get(key);
  if (!entry || entry.expiresAt <= Date.now()) {
    return { cached: false };
  }
  return { cached: true, expiresAt: new Date(entry.expiresAt) };
}
