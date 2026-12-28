import { useEffect, useState } from "react";
import { API_BASE_URL } from "../../config/api";
import { loadProjects } from "./catalog.js";

export default function useProjects() {
  const [state, setState] = useState({ projects: [], loading: true, error: false });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let controller;
    async function refresh() {
      controller?.abort();
      const request = new AbortController();
      controller = request;
      const timeout = setTimeout(() => request.abort("timeout"), 12000);
      try {
        const projects = await loadProjects(API_BASE_URL, request.signal);
        if (controller === request) setState({ projects, loading: false, error: false });
      } catch {
        if (controller === request) {
          setState(previous => ({ ...previous, loading: false, error: true }));
        }
      } finally {
        clearTimeout(timeout);
      }
    }
    refresh();
    window.addEventListener("focus", refresh);
    return () => {
      window.removeEventListener("focus", refresh);
      controller?.abort();
      controller = null;
    };
  }, [attempt]);

  function retry() {
    setState(previous => ({ ...previous, loading: true, error: false }));
    setAttempt(previous => previous + 1);
  }
  return { ...state, retry };
}
