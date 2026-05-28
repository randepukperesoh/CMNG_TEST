"use client";

import { useEffect, useRef } from "react";

const SEARCH_DEBOUNCE_MS = 400;

type UseOrganisationFilterHandlersArgs = {
  resetFilters: () => void;
  setActivity: (value: string) => void;
  setBuilding: (value: string) => void;
  setSearch: (value: string) => void;
};

export function useOrganisationFilterHandlers({
  resetFilters,
  setActivity,
  setBuilding,
  setSearch,
}: UseOrganisationFilterHandlersArgs) {
  const searchTimeoutRef = useRef<number | null>(null);

  const cancelPendingSearch = () => {
    if (!searchTimeoutRef.current) {
      return;
    }

    window.clearTimeout(searchTimeoutRef.current);
    searchTimeoutRef.current = null;
  };

  useEffect(() => {
    return () => cancelPendingSearch();
  }, []);

  const scheduleSearch = (value: string) => {
    cancelPendingSearch();

    searchTimeoutRef.current = window.setTimeout(() => {
      setSearch(value);
      searchTimeoutRef.current = null;
    }, SEARCH_DEBOUNCE_MS);
  };

  const handleResetFilters = () => {
    cancelPendingSearch();
    resetFilters();
  };

  const handleActivityChange = (value: string) => {
    cancelPendingSearch();
    setActivity(value);
  };

  const handleBuildingChange = (value: string) => {
    cancelPendingSearch();
    setBuilding(value);
  };

  return {
    handleActivityChange,
    handleBuildingChange,
    handleResetFilters,
    scheduleSearch,
  };
}
