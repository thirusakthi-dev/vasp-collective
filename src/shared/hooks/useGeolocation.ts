import { useCallback, useEffect, useRef, useState } from "react";

/**
 * useGeolocation — Reactive live location using the browser Geolocation API.
 *
 * Permission is only requested when `requestLocation()` is called (bound to a
 * visitor click on the location indicator). Positions are kept up to date with
 * `watchPosition` and the watcher is cleaned up on unmount. Nothing is stored
 * or transmitted to a server.
 */
export interface LocationCoords {
  latitude: number;
  longitude: number;
}

export interface GeolocationState {
  coords: LocationCoords | null;
  error: string | null;
  isSupported: boolean;
  isWatching: boolean;
}

export interface UseGeolocationReturn extends GeolocationState {
  requestLocation: () => void;
  stopWatching: () => void;
}

const PERMISSION_DENIED = 1;
const POSITION_UNAVAILABLE = 2;
const TIMEOUT = 3;

const errorMessage = (code: number): string => {
  switch (code) {
    case PERMISSION_DENIED:
      return "Location permission denied.";
    case POSITION_UNAVAILABLE:
      return "Location information unavailable.";
    case TIMEOUT:
      return "Location request timed out.";
    default:
      return "Location unavailable.";
  }
};

export const formatCoordinate = (value: number, isLatitude: boolean): string => {
  const suffix = isLatitude ? (value >= 0 ? "N" : "S") : (value >= 0 ? "E" : "W");
  return `${Math.abs(value).toFixed(4)}° ${suffix}`;
};

export function useGeolocation(): UseGeolocationReturn {
  const [state, setState] = useState<GeolocationState>({
    coords: null,
    error: null,
    // Optimistic default for the client. Server rendering runs without
    // `navigator`, so hardcoding `false` here would disable geolocation for
    // supported browsers after hydration. Unsupported browsers are handled
    // gracefully by the runtime `navigator.geolocation` check in
    // `requestLocation`, which reports `Location unavailable.`
    isSupported: true,
    isWatching: false,
  });
  const watchIdRef = useRef<number | null>(null);

  const stopWatching = useCallback(() => {
    if (
      watchIdRef.current !== null &&
      typeof navigator !== "undefined" &&
      navigator.geolocation
    ) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }
    setState((prev) => ({ ...prev, isWatching: false }));
  }, []);

  const requestLocation = useCallback(() => {
    if (!state.isSupported) {
      setState((prev) => ({ ...prev, error: "Location unavailable." }));
      return;
    }
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setState((prev) => ({ ...prev, error: "Location unavailable." }));
      return;
    }

    setState((prev) => ({ ...prev, error: null, isWatching: true }));

    const onSuccess = (position: GeolocationPosition) => {
      const { latitude, longitude } = position.coords;
      setState((prev) => ({
        ...prev,
        coords: { latitude, longitude },
        error: null,
        isWatching: true,
      }));
    };

    const onError = (err: GeolocationPositionError) => {
      setState((prev) => ({
        ...prev,
        error: errorMessage(err.code),
        isWatching: false,
        coords: null,
      }));
    };

    watchIdRef.current = navigator.geolocation.watchPosition(
      onSuccess,
      onError,
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  }, [state.isSupported]);

  useEffect(() => {
    return () => stopWatching();
  }, [stopWatching]);

  return { ...state, requestLocation, stopWatching };
}
