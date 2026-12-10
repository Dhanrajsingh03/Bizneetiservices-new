import { useEffect, useState } from 'react';

// Tiny event bus so sections can talk to the travelling card (and the contact form)
// without a state library. Remembers the last value so late subscribers are in sync.
const last = new Map<string, unknown>();

export function emit<T>(name: string, detail: T) {
  last.set(name, detail);
  window.dispatchEvent(new CustomEvent(name, { detail }));
}

export function useBus<T>(name: string, initial: T): T {
  const [value, setValue] = useState<T>(initial);
  useEffect(() => {
    if (last.has(name)) setValue(last.get(name) as T);
    const handler = (e: Event) => setValue((e as CustomEvent<T>).detail);
    window.addEventListener(name, handler);
    return () => window.removeEventListener(name, handler);
  }, [name]);
  return value;
}
