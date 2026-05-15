import { useEffect, useState } from "react";

const KEY = "salesflow:sidebar-collapsed";
const EVENT = "sidebar-collapsed-change";
const MOBILE_EVENT = "sidebar-mobile-toggle";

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

export function useMobileSidebar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => setOpen((e as CustomEvent<boolean>).detail);
    window.addEventListener(MOBILE_EVENT, handler);
    return () => window.removeEventListener(MOBILE_EVENT, handler);
  }, []);

  const setMobile = (next: boolean) => {
    setOpen(next);
    window.dispatchEvent(new CustomEvent(MOBILE_EVENT, { detail: next }));
  };

  return { open, setOpen: setMobile, toggle: () => setMobile(!open) };
}
