import { useMemo } from "react";

import type { OrganisationFiltersType } from "@/entities/organisation";
import type { Organisation } from "@/entities/organisation/model/types";

import type { OrganisationEditorFormValues } from "./schema";
import {
  isLocalOrganisationId,
  type OrganisationEditorDraft,
  useOrganisationEditorStore,
} from "./store";

export function useOrganisationsWithLocalDrafts({
  filters,
  organisations,
}: {
  filters: OrganisationFiltersType;
  organisations: Organisation[];
}) {
  const { drafts } = useOrganisationEditorStore();

  return useMemo(
    () => mergeOrganisationsWithDrafts({ drafts, filters, organisations }),
    [drafts, filters, organisations],
  );
}

export function useOrganisationWithLocalDraft(organisation: Organisation | undefined) {
  const { drafts } = useOrganisationEditorStore();

  return useMemo(() => {
    if (!organisation) {
      return undefined;
    }

    const draft = drafts.find(({ id }) => id === organisation.id);

    return draft ? getOrganisationFromDraft(draft, organisation) : organisation;
  }, [drafts, organisation]);
}

export function useLocalDraftOrganisation(organisationId: number) {
  const { drafts } = useOrganisationEditorStore();

  return useMemo(() => {
    const draft = drafts.find(({ id }) => id === organisationId);

    return draft ? getOrganisationFromDraft(draft, draft.source) : undefined;
  }, [drafts, organisationId]);
}

function mergeOrganisationsWithDrafts({
  drafts,
  filters,
  organisations,
}: {
  drafts: OrganisationEditorDraft[];
  filters: OrganisationFiltersType;
  organisations: Organisation[];
}) {
  const draftsById = new Map(drafts.map((draft) => [draft.id, draft]));
  const mergedOrganisations = organisations.flatMap((organisation) => {
    const draft = draftsById.get(organisation.id);
    const nextOrganisation = draft ? getOrganisationFromDraft(draft, organisation) : organisation;

    return matchesOrganisationFilters(nextOrganisation, filters) ? [nextOrganisation] : [];
  });
  const mergedOrganisationIds = new Set(mergedOrganisations.map(({ id }) => id));
  const localDraftOrganisations = drafts.flatMap((draft) => {
    if (mergedOrganisationIds.has(draft.id)) {
      return [];
    }

    if (draft.mode === "edit" && !draft.source) {
      return [];
    }

    const organisation = getOrganisationFromDraft(draft, draft.source);

    return matchesOrganisationFilters(organisation, filters) ? [organisation] : [];
  });

  return [...localDraftOrganisations, ...mergedOrganisations];
}

function getOrganisationFromDraft(
  draft: OrganisationEditorDraft,
  fallback?: Organisation,
): Organisation {
  const building = draft.references.building ?? fallback?.building;

  return {
    activities: draft.references.activities,
    id: draft.id,
    name: draft.values.name.trim(),
    phones: getPhonesFromValues(draft.values),
    ...(building ? { building } : {}),
  };
}

function getPhonesFromValues(values: OrganisationEditorFormValues) {
  return values.phones.map(({ value }) => ({
    phone_number: value.trim(),
  }));
}

function matchesOrganisationFilters(organisation: Organisation, filters: OrganisationFiltersType) {
  if (filters.organisationId !== undefined) {
    return organisation.id === filters.organisationId;
  }

  if (filters.buildingId !== undefined) {
    return organisation.building?.id === filters.buildingId;
  }

  if (filters.activityId !== undefined) {
    return organisation.activities.some(({ id }) => id === filters.activityId);
  }

  if (filters.activityName) {
    const { activityName } = filters;

    return organisation.activities.some(({ name }) => includesSearchValue(name, activityName));
  }

  if (filters.name) {
    return includesSearchValue(organisation.name, filters.name);
  }

  return true;
}

function includesSearchValue(value: string, searchValue: string) {
  return value.toLowerCase().includes(searchValue.toLowerCase());
}

export { isLocalOrganisationId };
