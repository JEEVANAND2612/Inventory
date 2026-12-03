const API_BASE_URL = "http://localhost:8000/api/v1";

export async function api<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    credentials: "include",
    ...options,
  });

  if (!res.ok) {
    let errorMessage = "API Error";

    try {
      const error = await res.json();
      errorMessage = error.detail || error.message || errorMessage;
    } catch {
      // ignore JSON parse errors
    }

    throw new Error(errorMessage);
  }

  if (res.status === 204) {
    return undefined as unknown as T;
  }

  return res.json();
}
