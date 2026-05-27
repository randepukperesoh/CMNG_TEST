"use client";

import { useCallback, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { type OrganisationFiltersType } from "@/entities/organisation";

import {
  activateMode,
  applyActivityFilter,
  applyBuildingFilter,
  applySearchFilter,
  clearAllFilters,
  getFilterModeValue,
  getOrganisationFilterValues,
  getUpdatedFiltersUrl,
} from "./index.helpers";

type UseOrganisationFilterParamsArgs = {
  filters: OrganisationFiltersType;
};

export function useOrganisationFilterParams({ filters }: UseOrganisationFilterParamsArgs) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const searchParamsString = searchParams?.toString() ?? "";

  const updateParams = useCallback(
    (update: (params: URLSearchParams) => void) => {
      const url = getUpdatedFiltersUrl({
        pathname,
        searchParamsString,
        update,
      });

      router.replace(url, {
        scroll: false,
      });
    },
    [pathname, router, searchParamsString],
  );

  const values = useMemo(
    () =>
      getOrganisationFilterValues({
        filters,
        searchParamsString,
      }),
    [filters, searchParamsString],
  );

  const setMode = useCallback(
    (value: string) => {
      updateParams((params) => activateMode(params, getFilterModeValue(value)));
    },
    [updateParams],
  );

  const setSearch = useCallback(
    (value: string) => {
      updateParams((params) => applySearchFilter(params, value, values.mode));
    },
    [updateParams, values.mode],
  );

  const setActivity = useCallback(
    (value: string) => {
      updateParams((params) => applyActivityFilter(params, value));
    },
    [updateParams],
  );

  const setBuilding = useCallback(
    (value: string) => {
      updateParams((params) => applyBuildingFilter(params, value));
    },
    [updateParams],
  );

  const resetFilters = useCallback(() => {
    updateParams(clearAllFilters);
  }, [updateParams]);

  return {
    resetFilters,
    setActivity,
    setBuilding,
    setMode,
    setSearch,
    values,
  };
}
