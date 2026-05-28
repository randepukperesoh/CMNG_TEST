"use client";

import { useQuery } from "@tanstack/react-query";

import { organisationQueries } from "@/entities/organisation";
import {
  isLocalOrganisationId,
  useLocalDraftOrganisation,
  useOrganisationWithLocalDraft,
} from "@/features/organisation-editor";

import { DETAILS_LABELS } from "./details-labels";
import { DetailsHeader } from "./details-header";
import { DetailsStatus } from "./details-status";
import { DetailsSummary } from "./details-summary";
import { DetailsTabs } from "./details-tabs";

type OrganisationDetailsPageProps = {
  organisationId: number;
};

export function OrganisationDetailsPage({ organisationId }: OrganisationDetailsPageProps) {
  const isLocalOrganisation = isLocalOrganisationId(organisationId);
  const {
    data: organisation,
    isError,
    isLoading,
  } = useQuery({
    ...organisationQueries.detail(organisationId),
    enabled: !isLocalOrganisation,
  });
  const localOrganisation = useLocalDraftOrganisation(organisationId);
  const organisationWithDraft = useOrganisationWithLocalDraft(organisation);
  const visibleOrganisation = isLocalOrganisation ? localOrganisation : organisationWithDraft;

  if (!isLocalOrganisation && isLoading) {
    return <DetailsStatus>{DETAILS_LABELS.loading}</DetailsStatus>;
  }

  if ((!isLocalOrganisation && isError) || !visibleOrganisation) {
    return <DetailsStatus>{DETAILS_LABELS.error}</DetailsStatus>;
  }

  return (
    <main className="flex min-h-[calc(100vh-4rem)] w-full flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <DetailsHeader organisation={visibleOrganisation} />
      <DetailsSummary organisation={visibleOrganisation} />
      <DetailsTabs organisation={visibleOrganisation} />
    </main>
  );
}
