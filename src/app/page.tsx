import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";

import {
  organisationQueries,
  parseOrganisationFilters,
  type OrganisationSearchParams,
} from "@/entities/organisation";
import { parseOrganisationViewMode } from "@/features/organisation-view-mode";
import { HomePage } from "@/screens/home";
import { parsePageParam } from "@/shared/lib/pagination";

export const dynamic = "force-dynamic";

type HomeProps = {
  searchParams?: Promise<OrganisationSearchParams>;
};

export default async function Home({ searchParams }: HomeProps) {
  const params = (await searchParams) ?? {};
  const filters = parseOrganisationFilters(params);
  const page = parsePageParam(params);
  const viewMode = parseOrganisationViewMode(params);
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery(organisationQueries.list(filters));

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <HomePage filters={filters} page={page} viewMode={viewMode} />
    </HydrationBoundary>
  );
}
