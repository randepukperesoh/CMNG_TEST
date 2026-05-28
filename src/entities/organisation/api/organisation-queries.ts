import { queryOptions } from "@tanstack/react-query";

import { getOrganisationById } from "./index.helpers";
import { getOrganisationReferencesData, getOrganisations } from "./organisation-api";
import { type OrganisationFilters } from "../model/filters";

export const organisationQueries = {
  all: ["organisations"] as const,
  detail: (organisationId: number) =>
    queryOptions({
      queryFn: () => getOrganisationById(organisationId),
      queryKey: [...organisationQueries.all, "detail", organisationId] as const,
    }),
  list: (filters: OrganisationFilters) =>
    queryOptions({
      queryFn: () => getOrganisations(filters),
      queryKey: [...organisationQueries.all, "list", filters] as const,
    }),
  references: () =>
    queryOptions({
      queryFn: getOrganisationReferencesData,
      queryKey: [...organisationQueries.all, "references"] as const,
    }),
};
