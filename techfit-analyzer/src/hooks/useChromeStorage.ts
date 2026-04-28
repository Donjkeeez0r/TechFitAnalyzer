import { useCallback, useEffect, useState } from 'react';

type UseChromeStorageResult<T> = {
  value: T;
  setValue: (next: T | ((prev: T) => T)) => Promise<void>;
  isLoading: boolean;
  error: string | null;
};

function hasChromeStorage() {
  return typeof globalThis.chrome !== 'undefined' && Boolean(globalThis.chrome.storage?.local);
}

export function useChromeStorage<T>(
  key: string,
  initialValue: T,
): UseChromeStorageResult<T> {
  const storageAvailable = hasChromeStorage();
  const [value, setInternalValue] = useState<T>(initialValue);
  const [isLoading, setIsLoading] = useState(storageAvailable);
  const [error, setError] = useState<string | null>(
    storageAvailable ? null : 'chrome.storage.local is unavailable in this environment.',
  );

  useEffect(() => {
    let cancelled = false;

    if (!storageAvailable) {
      return;
    }

    globalThis.chrome.storage.local
      .get([key])
      .then((result) => {
        if (cancelled) return;
        if (key in result) {
          setInternalValue(result[key] as T);
        }
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : 'Failed to read from chrome storage.');
      })
      .finally(() => {
        if (cancelled) return;
        setIsLoading(false);
      });

    const onChanged: Parameters<typeof globalThis.chrome.storage.onChanged.addListener>[0] = (
      changes,
      area,
    ) => {
      if (area !== 'local' || !changes[key]) return;

      const nextValue = changes[key].newValue;
      if (typeof nextValue !== 'undefined') {
        setInternalValue(nextValue as T);
      }
    };

  globalThis.chrome.storage.onChanged.addListener(onChanged);

    return () => {
      cancelled = true;
      globalThis.chrome.storage.onChanged.removeListener(onChanged);
    };
  }, [key, storageAvailable]);

  const setValue = useCallback(
    async (next: T | ((prev: T) => T)) => {
      if (!storageAvailable) {
        setError('chrome.storage.local is unavailable in this environment.');
        return;
      }

      setError(null);
      const resolvedValue = typeof next === 'function' ? (next as (prev: T) => T)(value) : next;

      setInternalValue(resolvedValue);
      try {
        await globalThis.chrome.storage.local.set({ [key]: resolvedValue });
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Failed to save to chrome storage.');
      }
    },
    [key, storageAvailable, value],
  );

  return { value, setValue, isLoading, error };
}
