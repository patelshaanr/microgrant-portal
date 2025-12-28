export function getToken() {
    if (typeof window === "undefined") return null;
    return localStorage.getItem("token");
  }
  
  export async function apiFetch(path: string, init?: RequestInit) {
    const token = getToken();
    const headers = new Headers(init?.headers);
  
    if (!headers.has("content-type")) headers.set("content-type", "application/json");
    if (token) headers.set("authorization", `Bearer ${token}`);
  
    const res = await fetch(path, { ...init, headers });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data?.error ?? `Request failed: ${res.status}`);
    return data;
  }
  