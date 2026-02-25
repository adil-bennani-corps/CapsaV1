"use client";

import { useEffect, useCallback, useRef } from "react";

/**
 * Persists form data to sessionStorage so users don't lose progress
 * on accidental navigation or browser tab closure.
 */
export function useFormPersistence<T extends object>(
  key: string,
  data: T,
  setData: (data: T) => void
) {
  const storageKey = `capsa_form_${key}`;
  const initializedRef = useRef(false);

  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;

    try {
      const saved = sessionStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved) as T;
        setData(parsed);
      }
    } catch {
      // corrupted or unavailable — ignore silently
    }
  }, [storageKey, setData]);

  useEffect(() => {
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(data));
    } catch {
      // quota exceeded — ignore silently
    }
  }, [storageKey, data]);

  const clear = useCallback(() => {
    try {
      sessionStorage.removeItem(storageKey);
    } catch {
      // ignore
    }
  }, [storageKey]);

  return { clear };
}
