import { notFound } from "next/navigation";
import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";

import { organisationQueries } from "@/entities/organisation";
import { OrganisationDetailsPage } from "@/screens/organisation-details";

export const dynamic = "force-dynamic";

type OrganisationDetailsRouteProps = {
  params: Promise<{
    id: string;
  }>;
};

function parseOrganisationId(id: string) {
  const organisationId = Number(id);

  return Number.isInteger(organisationId) && organisationId !== 0 ? organisationId : undefined;
}

export default async function OrganisationDetailsRoute({ params }: OrganisationDetailsRouteProps) {
  const { id } = await params;
  const organisationId = parseOrganisationId(id);

  if (!organisationId) {
    notFound();
  }

  const queryClient = new QueryClient();

  if (organisationId > 0) {
    try {
      const organisation = await queryClient.fetchQuery(organisationQueries.detail(organisationId));

      if (!organisation) {
        notFound();
      }
    } catch (error) {
      if (isAxiosError(error) && error.response?.status === 404) {
        notFound();
      }

      throw error;
    }
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <OrganisationDetailsPage organisationId={organisationId} />
    </HydrationBoundary>
  );
}
