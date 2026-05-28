"use client";

import { useQuery } from "@tanstack/react-query";

import { organisationQueries, type OrganisationFiltersType } from "@/entities/organisation";
import { useOrganisationsWithLocalDrafts } from "@/features/organisation-editor";
import { getPaginationState } from "@/shared/lib/pagination";
import { Card, CardContent } from "@/shared/ui/card";

import { ORGANISATION_LIST_PAGE_SIZE } from "../model/pagination";
import { OrganisationCard } from "./organisation-card";
import { OrganisationListSkeleton } from "./organisation-list-skeleton";
import { OrganisationPagination } from "./organisation-pagination";

type OrganisationListProps = {
  filters: OrganisationFiltersType;
  page: number;
};

const LIST_LABELS = {
  empty: "Организации не найдены",
  error: "Не удалось загрузить организации",
} as const;

type OrganisationListStatus = keyof typeof LIST_LABELS | "loading";

const OrganisationListMessage = ({ children }: { children: string }) => {
  return (
    <Card className="w-full">
      <CardContent className="text-muted-foreground py-8 text-center text-sm">
        {children}
      </CardContent>
    </Card>
  );
};

function getOrganisationListStatus({
  isEmpty,
  isError,
  isLoading,
}: {
  isEmpty: boolean;
  isError: boolean;
  isLoading: boolean;
}): OrganisationListStatus | undefined {
  if (isLoading) {
    return "loading";
  }

  if (isError) {
    return "error";
  }

  if (isEmpty) {
    return "empty";
  }

  return undefined;
}

export const OrganisationList = ({ filters, page }: OrganisationListProps) => {
  const { data = [], isError, isLoading } = useQuery(organisationQueries.list(filters));
  const dataWithDrafts = useOrganisationsWithLocalDrafts({
    filters,
    organisations: isError ? [] : data,
  });
  const pagination = getPaginationState({
    itemCount: dataWithDrafts.length,
    page,
    pageSize: ORGANISATION_LIST_PAGE_SIZE,
  });
  const organisations = dataWithDrafts.slice(pagination.startIndex, pagination.endIndex);
  const status = getOrganisationListStatus({
    isEmpty: dataWithDrafts.length === 0,
    isError,
    isLoading,
  });

  return (
    <div className="flex w-full flex-col gap-4">
      {status === "loading" && <OrganisationListSkeleton />}
      {status && status !== "loading" && (
        <OrganisationListMessage>{LIST_LABELS[status]}</OrganisationListMessage>
      )}
      {!status &&
        organisations.map((organisation) => (
          <OrganisationCard key={organisation.id} organisation={organisation} />
        ))}
      {!status && <OrganisationPagination pagination={pagination} />}
    </div>
  );
};
