import {
  ALL_ORGANISATION_FILTER_PARAM_KEYS,
  ORGANISATION_FILTER_MODE_PARAM,
  ORGANISATION_FILTER_PARAM_GROUPS,
  ORGANISATION_FILTER_PARAM_KEYS,
  type OrganisationFiltersType,
} from "@/entities/organisation";
import { PAGINATION_PAGE_PARAM } from "@/shared/config/search-params";

import {
  ALL_FILTER_VALUE,
  FILTERS_CONFIG,
  isOrganisationFilterMode,
  type OrganisationFilterMode,
} from "./config";

type ActiveFilterMode = Exclude<OrganisationFilterMode, typeof ALL_FILTER_VALUE>;

type GetUpdatedFiltersUrlArgs = {
  pathname: string | null;
  searchParamsString: string;
  update: (params: URLSearchParams) => void;
};

type OrganisationFilterValuesArgs = {
  filters: OrganisationFiltersType;
  searchParamsString: string;
};

const paramsToClearByMode = {
  activity: [
    ...ORGANISATION_FILTER_PARAM_GROUPS.name,
    ...ORGANISATION_FILTER_PARAM_GROUPS.building,
    ...ORGANISATION_FILTER_PARAM_GROUPS.area,
  ],
  building: [
    ...ORGANISATION_FILTER_PARAM_GROUPS.name,
    ...ORGANISATION_FILTER_PARAM_GROUPS.activity,
    ...ORGANISATION_FILTER_PARAM_GROUPS.area,
  ],
  name: [
    ...ORGANISATION_FILTER_PARAM_GROUPS.activity,
    ...ORGANISATION_FILTER_PARAM_GROUPS.building,
    ...ORGANISATION_FILTER_PARAM_GROUPS.area,
  ],
} as const satisfies Record<ActiveFilterMode, readonly string[]>;

function deleteParams(params: URLSearchParams, keys: readonly string[]) {
  keys.forEach((key) => params.delete(key));
}

function setTextParam(params: URLSearchParams, key: string, value: string) {
  const normalizedValue = value.trim();

  if (normalizedValue) {
    params.set(key, normalizedValue);
    return;
  }

  params.delete(key);
}

export function clearAllFilters(params: URLSearchParams) {
  deleteParams(params, ALL_ORGANISATION_FILTER_PARAM_KEYS);
  params.delete(ORGANISATION_FILTER_MODE_PARAM);
}

export function activateMode(params: URLSearchParams, mode: OrganisationFilterMode) {
  if (mode === ALL_FILTER_VALUE) {
    clearAllFilters(params);
    return;
  }

  params.set(ORGANISATION_FILTER_MODE_PARAM, mode);
  deleteParams(params, paramsToClearByMode[mode]);
}

export function getFilterModeValue(value: string) {
  return isOrganisationFilterMode(value) ? value : ALL_FILTER_VALUE;
}

export function applySearchFilter(
  params: URLSearchParams,
  value: string,
  currentMode: OrganisationFilterMode,
) {
  const mode = currentMode === "activity" ? "activity" : "name";
  const activeParams =
    mode === "activity"
      ? ORGANISATION_FILTER_PARAM_GROUPS.activity
      : ORGANISATION_FILTER_PARAM_GROUPS.name;
  const paramName = mode === "activity" ? "activityName" : "name";

  activateMode(params, mode);
  deleteParams(params, activeParams);
  setTextParam(params, paramName, value);
}

export function applyActivityFilter(params: URLSearchParams, value: string) {
  const option = FILTERS_CONFIG.selects.activity.options.find((item) => item.value === value);

  if (!option || option.value === ALL_FILTER_VALUE) {
    clearAllFilters(params);
    return;
  }

  activateMode(params, "activity");
  deleteParams(params, ORGANISATION_FILTER_PARAM_GROUPS.activity);
  setTextParam(params, "activityName", option.queryValue ?? option.label);
}

export function applyBuildingFilter(params: URLSearchParams, value: string) {
  if (value === ALL_FILTER_VALUE) {
    clearAllFilters(params);
    return;
  }

  activateMode(params, "building");
  deleteParams(params, ORGANISATION_FILTER_PARAM_GROUPS.building);
  setTextParam(params, "buildingId", value);
}

export function getUpdatedFiltersUrl({
  pathname,
  searchParamsString,
  update,
}: GetUpdatedFiltersUrlArgs) {
  const params = new URLSearchParams(searchParamsString);
  const nextPathname = pathname ?? "/";

  update(params);
  params.delete(PAGINATION_PAGE_PARAM);

  const query = params.toString();

  return query ? `${nextPathname}?${query}` : nextPathname;
}

export function getOrganisationFilterValues({
  filters,
  searchParamsString,
}: OrganisationFilterValuesArgs) {
  const params = new URLSearchParams(searchParamsString);
  const mode = getMode(params, filters);
  const name = readParam(params, ORGANISATION_FILTER_PARAM_KEYS.name, filters.name);
  const activityName = readParam(
    params,
    ORGANISATION_FILTER_PARAM_KEYS.activityName,
    filters.activityName,
  );
  const buildingId = readParam(
    params,
    ORGANISATION_FILTER_PARAM_KEYS.buildingId,
    filters.buildingId,
  );

  return {
    activity: getActivitySelectValue(params, filters),
    building: getConfiguredValue(buildingId, FILTERS_CONFIG.selects.building.options),
    mode,
    search: mode === "activity" ? activityName : name,
    searchPlaceholder:
      mode === "activity"
        ? FILTERS_CONFIG.input.placeholders.activity
        : FILTERS_CONFIG.input.placeholders.default,
  };
}

function readParam(params: URLSearchParams, keys: readonly string[], fallback?: number | string) {
  for (const key of keys) {
    const value = params.get(key);

    if (value) {
      return value;
    }
  }

  return fallback === undefined ? "" : String(fallback);
}

function inferMode(filters: OrganisationFiltersType): OrganisationFilterMode {
  if (filters.buildingId !== undefined) {
    return "building";
  }

  if (filters.activityId !== undefined || filters.activityName) {
    return "activity";
  }

  if (filters.name) {
    return "name";
  }

  return ALL_FILTER_VALUE;
}

function getMode(params: URLSearchParams, filters: OrganisationFiltersType) {
  const mode = params.get(ORGANISATION_FILTER_MODE_PARAM);

  return isOrganisationFilterMode(mode) ? mode : inferMode(filters);
}

function getConfiguredValue(
  value: string,
  options: readonly {
    value: string;
  }[],
) {
  return options.some((option) => option.value === value) ? value : ALL_FILTER_VALUE;
}

function getActivitySelectValue(params: URLSearchParams, filters: OrganisationFiltersType) {
  const activityName = readParam(
    params,
    ORGANISATION_FILTER_PARAM_KEYS.activityName,
    filters.activityName,
  );
  const option = FILTERS_CONFIG.selects.activity.options.find(
    (item) => item.queryValue === activityName || item.value === activityName,
  );

  return option?.value ?? ALL_FILTER_VALUE;
}
