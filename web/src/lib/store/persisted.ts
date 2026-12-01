/**
 * A small browser-storage store. It writes only when something changes it, and picks up other
 * tabs through the `storage` event, which never fires in the tab that wrote the value.
 */
export function persisted<T>(key: string, seed: T, enabled = true) {
  const listeners = new Set<() => void>();
  let loaded = false;
  let value = seed;

  function read(raw: string | null): T {
    if (!raw) return seed;
    try {
      const parsed = JSON.parse(raw) as T;
      return typeof parsed === typeof seed && Array.isArray(parsed) === Array.isArray(seed)
        ? parsed
        : seed;
    } catch {
      return seed;
    }
  }

  function get(): T {
    if (!loaded && enabled && typeof window !== "undefined") {
      loaded = true;
      try {
        value = read(window.localStorage.getItem(key));
      } catch {
        value = seed;
      }
    }
    return value;
  }

  function emit() {
    listeners.forEach((listener) => listener());
  }

  function set(update: (current: T) => T) {
    const next = update(get());
    if (Object.is(next, value)) return;
    value = next;
    try {
      if (enabled) window.localStorage.setItem(key, JSON.stringify(next));
    } catch {
      // Private windows can refuse storage; the value still works for this visit.
    }
    emit();
  }

  function subscribe(listener: () => void) {
    if (!listeners.size && enabled) window.addEventListener("storage", onStorage);
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
      if (!listeners.size) window.removeEventListener("storage", onStorage);
    };
  }

  function onStorage(event: StorageEvent) {
    if (event.key !== key && event.key !== null) return;
    loaded = true;
    value = read(event.key === null ? null : event.newValue);
    emit();
  }

  return { get, set, subscribe, server: () => seed };
}
