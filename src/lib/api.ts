// Клиент API eng-app (собственный backend на Timeweb: аккаунты, профиль, прогресс).
// Токен сессии хранится в localStorage; гостевой прогресс — как и раньше, в localStorage.

export const API_URL = (
  process.env.NEXT_PUBLIC_API_URL ?? "https://eng.109.73.194.197.sslip.io"
).replace(/\/+$/, "");

const TOKEN_KEY = "eng-app:auth-token";

export type AuthUser = {
  id: string;
  email: string;
  displayName: string;
};

export type Profile = {
  visitCount: number;
  lastVisitAt: string | null;
  keyboardLayout: "us" | "en" | null;
};

export type ChecklistRemoteItem = {
  itemId: string;
  confidence: number;
  updatedAt: string;
};

export type LearningRemoteItem = {
  itemId: string;
  stepId: string;
  updatedAt: string;
};

export class ApiError extends Error {
  code: string;
  status: number;

  constructor(message: string, code: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.code = code;
    this.status = status;
  }
}

export function getToken(): string | null {
  try {
    return window.localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setToken(token: string | null): void {
  try {
    if (token) {
      window.localStorage.setItem(TOKEN_KEY, token);
    } else {
      window.localStorage.removeItem(TOKEN_KEY);
    }
  } catch {
    // localStorage может быть недоступен — не страшно
  }
}

type RequestOptions = {
  method?: string;
  body?: unknown;
};

async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { method = "GET", body } = options;
  const headers: Record<string, string> = {};
  const token = getToken();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError(
      "Не удалось связаться с сервером. Проверьте подключение к интернету.",
      "network_error",
      0,
    );
  }

  if (response.status === 204) {
    return undefined as T;
  }

  let data: unknown = null;
  try {
    data = await response.json();
  } catch {
    // пустой или не-JSON ответ
  }

  if (!response.ok) {
    const payload = (data ?? {}) as { code?: string; message?: string };
    const code = typeof payload.code === "string" ? payload.code : "http_error";
    const message =
      typeof payload.message === "string" && payload.message
        ? payload.message
        : "Не удалось выполнить запрос. Попробуйте ещё раз.";
    throw new ApiError(message, code, response.status);
  }

  return data as T;
}

// ---------- Авторизация ----------

export function apiRegister(data: {
  email: string;
  password: string;
  displayName?: string;
}): Promise<{ token: string; user: AuthUser }> {
  return apiRequest("/api/auth/register", { method: "POST", body: data });
}

export function apiLogin(data: {
  email: string;
  password: string;
}): Promise<{ token: string; user: AuthUser }> {
  return apiRequest("/api/auth/login", { method: "POST", body: data });
}

export function apiLogout(): Promise<void> {
  return apiRequest("/api/auth/logout", { method: "POST" });
}

export function apiMe(): Promise<{ user: AuthUser }> {
  return apiRequest("/api/auth/me");
}

// ---------- Профиль ----------

export function apiGetProfile(): Promise<{ profile: Profile }> {
  return apiRequest("/api/profile");
}

export function apiRegisterVisit(): Promise<{ profile: Profile }> {
  return apiRequest("/api/profile/visit", { method: "POST" });
}

export function apiUpdateProfile(keyboardLayout: "us" | "en"): Promise<{ profile: Profile }> {
  return apiRequest("/api/profile", { method: "PATCH", body: { keyboardLayout } });
}

// ---------- Прогресс чек-листа и словаря ----------

export function apiGetChecklist(): Promise<{ items: ChecklistRemoteItem[] }> {
  return apiRequest("/api/checklist");
}

export function apiPutChecklist(
  itemId: string,
  confidence: number,
): Promise<{ item: ChecklistRemoteItem }> {
  return apiRequest(`/api/checklist/${encodeURIComponent(itemId)}`, {
    method: "PUT",
    body: { confidence },
  });
}

export function apiDeleteChecklist(itemId: string): Promise<void> {
  return apiRequest(`/api/checklist/${encodeURIComponent(itemId)}`, { method: "DELETE" });
}

export function apiBulkChecklist(
  items: Array<{ itemId: string; confidence: number }>,
): Promise<{ saved: number }> {
  return apiRequest("/api/checklist/bulk", { method: "POST", body: { items } });
}

// ---------- Прогресс по шагам уроков ----------

export function apiGetLearning(): Promise<{ items: LearningRemoteItem[] }> {
  return apiRequest("/api/learning");
}

export function apiPutLearning(itemId: string, stepId: string): Promise<void> {
  return apiRequest(
    `/api/learning/${encodeURIComponent(itemId)}/${encodeURIComponent(stepId)}`,
    { method: "PUT" },
  );
}

export function apiDeleteLearning(itemId: string, stepId: string): Promise<void> {
  return apiRequest(
    `/api/learning/${encodeURIComponent(itemId)}/${encodeURIComponent(stepId)}`,
    { method: "DELETE" },
  );
}

export function apiBulkLearning(
  items: Array<{ itemId: string; stepId: string }>,
): Promise<{ saved: number }> {
  return apiRequest("/api/learning/bulk", { method: "POST", body: { items } });
}
