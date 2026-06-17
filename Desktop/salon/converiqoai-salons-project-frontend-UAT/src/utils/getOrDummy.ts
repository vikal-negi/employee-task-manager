export async function getOrDummy<T>(
  promise: Promise<Response> | null,
  parse: (res: Response) => Promise<T> = async (res) => (await res.json()) as T,
  dummy: T,
  opts?: { offline?: boolean; onError?: (e: unknown) => void }
): Promise<T> {
  const offlineFlag = (typeof window !== 'undefined' && (window as unknown as { OFFLINE_DEMO?: boolean }).OFFLINE_DEMO) ?? false;
  const offline = opts?.offline ?? offlineFlag ?? (process.env.NEXT_PUBLIC_OFFLINE_DEMO === 'true');
  if (offline || !promise) return dummy;
  try {
    const res = await promise;
    if (!res || !res.ok) return dummy;
    try {
      const data = await parse(res);
      // If array and empty, fall back to dummy
      if (Array.isArray(data) && data.length === 0) return dummy;
      return (data ?? dummy) as T;
    } catch {
      return dummy;
    }
  } catch (e) {
    opts?.onError?.(e);
    return dummy;
  }
}
