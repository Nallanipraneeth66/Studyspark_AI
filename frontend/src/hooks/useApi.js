import { useState, useCallback, useRef } from 'react';

/**
 * Generic async API hook with stale request prevention.
 * Each new call cancels the previous one via AbortController.
 */
export function useApi(apiFn) {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [slowRequest, setSlowRequest] = useState(false);
  const abortControllerRef = useRef(null);
  const requestIdRef = useRef(0);

  const execute = useCallback(async (...args) => {
    // Cancel any in-flight request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    const controller = new AbortController();
    abortControllerRef.current = controller;
    const currentRequestId = ++requestIdRef.current;

    setIsLoading(true);
    setError(null);
    setSlowRequest(false);

    // Show slow request message after 5 seconds
    const slowTimer = setTimeout(() => {
      if (requestIdRef.current === currentRequestId) {
        setSlowRequest(true);
      }
    }, 5000);

    try {
      const result = await apiFn(...args, controller.signal);

      // Only update state if this is still the latest request
      if (requestIdRef.current === currentRequestId) {
        setData(result);
        setIsLoading(false);
        setSlowRequest(false);
        return result;
      }
    } catch (err) {
      // Ignore aborted requests (they were superseded)
      if (err.code === 'TIMEOUT' && controller.signal.aborted && requestIdRef.current !== currentRequestId) {
        return;
      }
      if (requestIdRef.current === currentRequestId) {
        setError(err.message || 'An unexpected error occurred.');
        setIsLoading(false);
        setSlowRequest(false);
      }
    } finally {
      clearTimeout(slowTimer);
    }
  }, [apiFn]);

  const reset = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    setData(null);
    setIsLoading(false);
    setError(null);
    setSlowRequest(false);
  }, []);

  return { data, isLoading, error, slowRequest, execute, reset };
}
