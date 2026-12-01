const API_URL = (import.meta.env.VITE_API_URL ?? "").replace(/\/+$/, "");

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
  }
}

export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  if (!headers.has("lang")) headers.set("lang", document.documentElement.lang || "en");

  const res = await fetch(`${API_URL}/api/v1${path}`, { ...init, headers });
  const data = await res.json().catch(() => null);

  if (!res.ok) throw new ApiError(data?.message ?? res.statusText, res.status);
  return data as T;
}
