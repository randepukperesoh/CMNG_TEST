import {
  flattenActivityTree,
  getActivityTree,
  getOrganisationReferences,
  type OrganisationReferences,
} from "@/entities/organisation";
import type { Activity, Building, Organisation } from "@/entities/organisation/model/types";

export type EditorOption = {
  label: string;
  level?: number;
  value: string;
};

export type OrganisationEditorReferences = OrganisationReferences;

export type SelectedOrganisationEditorReferences = {
  activities: Activity[];
  building?: Building | undefined;
};

export function getOrganisationEditorReferences({
  references,
  organisations,
  organisation,
}: {
  references?: OrganisationReferences | undefined;
  organisations: readonly Organisation[];
  organisation?: Organisation | undefined;
}): OrganisationEditorReferences {
  const organisationReferences = getOrganisationReferences({ organisation, organisations });

  if (!references) {
    return organisationReferences;
  }

  return {
    activities: getUniqueById([...references.activities, ...organisationReferences.activities]),
    buildings: getUniqueById([...references.buildings, ...organisationReferences.buildings]),
  };
}

export function getBuildingOptions(references: OrganisationEditorReferences): EditorOption[] {
  return references.buildings.map((building) => ({
    label: building.address,
    value: String(building.id),
  }));
}

export function getActivityOptions(references: OrganisationEditorReferences): EditorOption[] {
  return flattenActivityTree(getActivityTree(references.activities)).map(({ activity, level }) => ({
    label: activity.name,
    level,
    value: String(activity.id),
  }));
}

export function getSelectedOrganisationEditorReferences({
  references,
  values,
}: {
  references: OrganisationEditorReferences;
  values: {
    activityIds: string[];
    buildingId: string;
  };
}): SelectedOrganisationEditorReferences {
  return {
    activities: values.activityIds.flatMap((activityId) => {
      const activity = references.activities.find(({ id }) => String(id) === activityId);

      return activity ? [activity] : [];
    }),
    building: references.buildings.find(({ id }) => String(id) === values.buildingId),
  };
}

function getUniqueById<TItem extends { id: number }>(items: TItem[]) {
  return [...new Map(items.map((item) => [item.id, item])).values()];
}
