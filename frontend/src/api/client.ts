export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
  const defaultHeaders: HeadersInit = {
    "Content-Type": "application/json"
  };

  if (typeof window !== "undefined") {
    const token = window.localStorage.getItem("token");
    if (token) {
      (defaultHeaders as any)["Authorization"] = `Bearer ${token}`;
    }
  }

  const res = await fetch(`/api${path}`, {
    headers: {
      ...defaultHeaders,
      ...(options.headers || {})
    },
    ...options
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "API error");
  }
  return res.json() as Promise<T>;
}
