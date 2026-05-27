import { normalizeOrganisationFilters, parseRawOrganisationFilters } from "./index.helpers";

export type OrganisationSearchParams = Record<string, string | string[] | undefined>;

export type OrganisationFiltersType = {
  activityId?: number;
  activityName?: string;
  buildingId?: number;
  name?: string;
  organisationId?: number;
};

export type OrganisationFilters = OrganisationFiltersType;

export {
  ALL_ORGANISATION_FILTER_PARAM_KEYS,
  ORGANISATION_FILTER_MODE_PARAM,
  ORGANISATION_FILTER_PARAM_GROUPS,
  ORGANISATION_FILTER_PARAM_KEYS,
} from "./index.helpers";

export function parseOrganisationFilters(searchParams: OrganisationSearchParams) {
  return normalizeOrganisationFilters(parseRawOrganisationFilters(searchParams), searchParams);
}
