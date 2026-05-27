import { queryOptions } from "@tanstack/react-query";

import { getOrganisations } from "./organisation-api";
import { type OrganisationFilters } from "../model/filters";

export const organisationQueries = {
  all: ["organisations"] as const,
  list: (filters: OrganisationFilters) =>
    queryOptions({
      queryFn: () => getOrganisations(filters),
      queryKey: [...organisationQueries.all, "list", filters] as const,
    }),
};
