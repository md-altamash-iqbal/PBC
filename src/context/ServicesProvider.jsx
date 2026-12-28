import { useCallback, useEffect, useRef, useState } from "react";
import { ServicesContext } from "./useServices";
import { fetchServices } from "../data/serviceApi";
import { API_BASE_URL } from "../config/api";

export default function ServicesProvider({ children }) {
  const [state, setState] = useState({ services: [], loading: true, error: false });
  const latest = useRef(null);

  const refresh = useCallback(async () => {
    latest.current?.abort();
    const controller = new AbortController();
    latest.current = controller;
    const timer = setTimeout(() => controller.abort(), 12000);
    try {
      const services = await fetchServices(API_BASE_URL, controller.signal);
      if (controller === latest.current) {
        setState({ services, loading: false, error: false });
      }
    } catch {
      if (controller === latest.current) {
        setState(previous => ({ ...previous, loading: false, error: true }));
      }
    } finally {
      clearTimeout(timer);
      if (controller === latest.current) latest.current = null;
    }
  }, []);

  useEffect(() => {
    const onVisible = () => {
      if (document.visibilityState === "visible") refresh();
    };
    const onFocus = () => {
      if (!latest.current || latest.current.signal.aborted) refresh();
    };
    // Defer until the first effect has survived React's development remount.
    const start = setTimeout(refresh, 0);
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("focus", onFocus);
    window.addEventListener("online", refresh);
    return () => {
      clearTimeout(start);
      latest.current?.abort();
      latest.current = null;
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("focus", onFocus);
      window.removeEventListener("online", refresh);
    };
  }, [refresh]);

  function retry() {
    setState(previous => ({ ...previous, error: false, loading: true }));
    refresh();
  }

  return (
    <ServicesContext.Provider value={{ ...state, retry }}>
      {children}
    </ServicesContext.Provider>
  );
}
