"use client";

import { useQuery } from "@tanstack/react-query";

import { organisationQueries } from "@/entities/organisation";

import { DETAILS_LABELS } from "./details-labels";
import { DetailsHeader } from "./details-header";
import { DetailsStatus } from "./details-status";
import { DetailsSummary } from "./details-summary";
import { DetailsTabs } from "./details-tabs";

type OrganisationDetailsPageProps = {
  organisationId: number;
};

export function OrganisationDetailsPage({ organisationId }: OrganisationDetailsPageProps) {
  const {
    data: organisation,
    isError,
    isLoading,
  } = useQuery(organisationQueries.detail(organisationId));

  if (isLoading) {
    return <DetailsStatus>{DETAILS_LABELS.loading}</DetailsStatus>;
  }

  if (isError || !organisation) {
    return <DetailsStatus>{DETAILS_LABELS.error}</DetailsStatus>;
  }

  return (
    <main className="flex min-h-[calc(100vh-4rem)] w-full flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <DetailsHeader organisation={organisation} />
      <DetailsSummary organisation={organisation} />
      <DetailsTabs organisation={organisation} />
    </main>
  );
}
