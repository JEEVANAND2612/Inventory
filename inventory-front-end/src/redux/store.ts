import { configureStore } from "@reduxjs/toolkit";
import { useDispatch } from "react-redux";

import supplierReducer from "./slices/supplierSlice";
import stockReducer from "./slices/stockSlice";
import settingsReducer from "./slices/settingsSlice";
import uiReducer from "./slices/uiSlice";
import categoryReducer from "./slices/categorySlice";
import reportsReducer from "./slices/reportSlice";

/* =======================
   Store
======================= */
export const store = configureStore({
  reducer: {
    supplier: supplierReducer,
    stock: stockReducer,
    settings: settingsReducer,
    ui: uiReducer,
    category: categoryReducer,
    reports: reportsReducer,
  },
});

/* =======================
   Types
======================= */
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

/* =======================
   Typed Dispatch Hook
======================= */
export const useAppDispatch = () => useDispatch<AppDispatch>();

/* =======================
   API Helper
======================= */
export const API_BASE_URL = "http://localhost:8000/api/v1";

export async function api<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    credentials: "include",
    ...options,
  });

  if (!res.ok) {
    let errorMessage = "API Error";
    try {
      const error = await res.json();
      errorMessage = error.detail || error.message || errorMessage;
    } catch {}
    throw new Error(errorMessage);
  }

  if (res.status === 204) return undefined as unknown as T;
  return res.json();
}
