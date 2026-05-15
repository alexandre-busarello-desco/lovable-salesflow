import { useEffect, useState } from "react";

const KEY = "salesflow:sidebar-collapsed";
const EVENT = "sidebar-collapsed-change";

export function useSidebarCollapsed() {
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    try {
      setCollapsed(localStorage.getItem(KEY) === "1");
    } catch {}
    const handler = (e: Event) => {
      setCollapsed((e as CustomEvent<boolean>).detail);
    };
    window.addEventListener(EVENT, handler);
    return () => window.removeEventListener(EVENT, handler);
  }, []);

  const toggle = () => {
    // Read the source of truth from localStorage to avoid stale state
    // from React StrictMode double-invokes or out-of-sync hook instances.
    let current = false;
    try {
      current = localStorage.getItem(KEY) === "1";
    } catch {}
    const next = !current;
    try {
      localStorage.setItem(KEY, next ? "1" : "0");
    } catch {}
    setCollapsed(next);
    window.dispatchEvent(new CustomEvent(EVENT, { detail: next }));
  };

  return { collapsed, toggle };
}
