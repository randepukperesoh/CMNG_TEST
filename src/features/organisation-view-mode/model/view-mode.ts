import type { OrganisationSearchParams } from "@/entities/organisation";

import {
  DEFAULT_ORGANISATION_VIEW_MODE,
  isOrganisationViewMode,
  ORGANISATION_VIEW_MODE_PARAM,
  type OrganisationViewMode,
} from "./index.helpers";

export { type OrganisationViewMode } from "./index.helpers";

export function parseOrganisationViewMode(
  searchParams: OrganisationSearchParams,
): OrganisationViewMode {
  const value = searchParams[ORGANISATION_VIEW_MODE_PARAM];
  const normalizedValue = Array.isArray(value) ? value[0] : value;

  return isOrganisationViewMode(normalizedValue) ? normalizedValue : DEFAULT_ORGANISATION_VIEW_MODE;
}
