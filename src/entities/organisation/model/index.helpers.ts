import type { OrganisationFiltersType, OrganisationSearchParams } from "./filters";

type OrganisationStringFilterKey = "activityName" | "name";
type OrganisationNumberFilterKey = Exclude<
  keyof OrganisationFiltersType,
  OrganisationStringFilterKey
>;
type OrganisationFilterMode = "activity" | "all" | "building" | "name";

export const ORGANISATION_FILTER_MODE_PARAM = "mode";

const organisationFilterModeValues = [
  "activity",
  "all",
  "building",
  "name",
] as const satisfies readonly OrganisationFilterMode[];

const stringFilterKeys = [
  "name",
  "activityName",
] as const satisfies readonly OrganisationStringFilterKey[];

const numberFilterKeys = [
  "activityId",
  "buildingId",
  "organisationId",
] as const satisfies readonly OrganisationNumberFilterKey[];

const LEGACY_AREA_FILTER_PARAM_KEYS = [
  "lat",
  "latMax",
  "lat_max",
  "latMin",
  "lat_min",
  "lng",
  "lngMax",
  "lng_max",
  "lngMin",
  "lng_min",
  "radius",
] as const;

export const ORGANISATION_FILTER_PARAM_KEYS = {
  activityId: ["activityId", "activity_id"],
  activityName: ["activityName", "activity_name"],
  buildingId: ["buildingId", "building_id"],
  name: ["name", "search"],
  organisationId: ["organisationId", "organizationId", "organisation_id", "organization_id"],
} as const satisfies Record<keyof OrganisationFiltersType, readonly string[]>;

export const ORGANISATION_FILTER_PARAM_GROUPS = {
  activity: [
    ...ORGANISATION_FILTER_PARAM_KEYS.activityId,
    ...ORGANISATION_FILTER_PARAM_KEYS.activityName,
  ],
  area: LEGACY_AREA_FILTER_PARAM_KEYS,
  building: ORGANISATION_FILTER_PARAM_KEYS.buildingId,
  name: ORGANISATION_FILTER_PARAM_KEYS.name,
  organisation: ORGANISATION_FILTER_PARAM_KEYS.organisationId,
} as const satisfies Record<string, readonly string[]>;

export const ALL_ORGANISATION_FILTER_PARAM_KEYS = [
  ...ORGANISATION_FILTER_PARAM_GROUPS.activity,
  ...ORGANISATION_FILTER_PARAM_GROUPS.area,
  ...ORGANISATION_FILTER_PARAM_GROUPS.building,
  ...ORGANISATION_FILTER_PARAM_GROUPS.name,
  ...ORGANISATION_FILTER_PARAM_GROUPS.organisation,
] as const;

export function parseRawOrganisationFilters(searchParams: OrganisationSearchParams) {
  const filters: OrganisationFiltersType = {};

  for (const key of stringFilterKeys) {
    const value = parseStringFilter(searchParams, key);

    if (value) {
      filters[key] = value;
    }
  }

  for (const key of numberFilterKeys) {
    const value = parseNumberFilter(searchParams, key);

    if (value !== undefined) {
      filters[key] = value;
    }
  }

  return filters;
}

export function normalizeOrganisationFilters(
  filters: OrganisationFiltersType,
  searchParams: OrganisationSearchParams,
) {
  const mode = parseOrganisationFilterMode(searchParams);

  if (mode === "all") {
    return {};
  }

  if (mode) {
    return getFiltersByMode(filters, mode);
  }

  return getFiltersByPriority(filters);
}

function parseStringFilter(
  searchParams: OrganisationSearchParams,
  key: OrganisationStringFilterKey,
) {
  const value = readSearchParam(searchParams, ORGANISATION_FILTER_PARAM_KEYS[key])?.trim();

  return value || undefined;
}

function parseNumberFilter(
  searchParams: OrganisationSearchParams,
  key: OrganisationNumberFilterKey,
) {
  const value = readSearchParam(searchParams, ORGANISATION_FILTER_PARAM_KEYS[key]);

  if (!value) {
    return undefined;
  }

  const parsedValue = Number(value);

  return Number.isFinite(parsedValue) ? parsedValue : undefined;
}

function parseOrganisationFilterMode(searchParams: OrganisationSearchParams) {
  const value = searchParams[ORGANISATION_FILTER_MODE_PARAM];
  const stringValue = Array.isArray(value) ? value[0] : value;

  return isOrganisationFilterMode(stringValue) ? stringValue : undefined;
}

function isOrganisationFilterMode(value: string | undefined): value is OrganisationFilterMode {
  return organisationFilterModeValues.includes(value as OrganisationFilterMode);
}

function getFiltersByPriority(filters: OrganisationFiltersType): OrganisationFiltersType {
  if (filters.organisationId !== undefined) {
    return {
      organisationId: filters.organisationId,
    };
  }

  if (filters.buildingId !== undefined) {
    return getFiltersByMode(filters, "building");
  }

  if (filters.activityId !== undefined || filters.activityName) {
    return getFiltersByMode(filters, "activity");
  }

  if (filters.name) {
    return getFiltersByMode(filters, "name");
  }

  return {};
}

function getFiltersByMode(
  filters: OrganisationFiltersType,
  mode: Exclude<OrganisationFilterMode, "all">,
): OrganisationFiltersType {
  if (mode === "building" && filters.buildingId !== undefined) {
    return {
      buildingId: filters.buildingId,
    };
  }

  if (mode === "activity") {
    if (filters.activityId !== undefined) {
      return {
        activityId: filters.activityId,
      };
    }

    if (filters.activityName) {
      return {
        activityName: filters.activityName,
      };
    }
  }

  if (mode === "name" && filters.name) {
    return {
      name: filters.name,
    };
  }

  return {};
}

function readSearchParam(searchParams: OrganisationSearchParams, keys: readonly string[]) {
  for (const key of keys) {
    const value = searchParams[key];
    const stringValue = Array.isArray(value) ? value[0] : value;

    if (stringValue) {
      return stringValue;
    }
  }

  return undefined;
}
