"use client";

import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";

import { flattenActivityTree, getActivityTree, organisationQueries } from "@/entities/organisation";

import { FILTERS_CONFIG, type FilterOption } from "../model/config";

export function useOrganisationFilterOptions() {
  const { activity, building } = FILTERS_CONFIG.selects;
  const { data: references } = useQuery(organisationQueries.references());
  const activityOptions = useMemo(
    () => [
      ...activity.options,
      ...flattenActivityTree(getActivityTree(references?.activities ?? [])).map<FilterOption>(
        ({ activity: activityItem, level }) => ({
          label: activityItem.name,
          level,
          value: String(activityItem.id),
        }),
      ),
    ],
    [activity.options, references?.activities],
  );
  const buildingOptions = useMemo(
    () => [
      ...building.options,
      ...(references?.buildings ?? []).map<FilterOption>((buildingItem) => ({
        label: buildingItem.address,
        value: String(buildingItem.id),
      })),
    ],
    [building.options, references?.buildings],
  );

  return {
    activityOptions,
    buildingOptions,
  };
}
