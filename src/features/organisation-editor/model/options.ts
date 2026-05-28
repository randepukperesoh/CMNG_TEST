import type { Activity, Building, Organisation } from "@/entities/organisation/model/types";

export type EditorOption = {
  label: string;
  value: string;
};

export type OrganisationEditorReferences = {
  activities: Activity[];
  buildings: Building[];
};

export type SelectedOrganisationEditorReferences = {
  activities: Activity[];
  building?: Building | undefined;
};

const EMPTY_REFERENCES: OrganisationEditorReferences = {
  activities: [],
  buildings: [],
};

export function getOrganisationEditorReferences({
  organisations,
  organisation,
}: {
  organisations: readonly Organisation[];
  organisation?: Organisation | undefined;
}): OrganisationEditorReferences {
  return getReferencesFromOrganisations([
    ...(organisation ? [organisation] : []),
    ...organisations,
  ]);
}

export function getBuildingOptions(references: OrganisationEditorReferences): EditorOption[] {
  return references.buildings.map((building) => ({
    label: building.address,
    value: String(building.id),
  }));
}

export function getActivityOptions(references: OrganisationEditorReferences): EditorOption[] {
  return references.activities.map((activity) => ({
    label: activity.name,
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

function getReferencesFromOrganisations(
  organisations: readonly Organisation[],
): OrganisationEditorReferences {
  if (organisations.length === 0) {
    return EMPTY_REFERENCES;
  }

  return organisations.reduce<OrganisationEditorReferences>(
    (references, organisation) => ({
      activities: addUniqueActivities(references.activities, organisation.activities),
      buildings: organisation.building
        ? addUniqueBuildings(references.buildings, [organisation.building])
        : references.buildings,
    }),
    EMPTY_REFERENCES,
  );
}

function addUniqueActivities(current: Activity[], next: readonly Activity[]) {
  const activitiesById = new Map(current.map((activity) => [activity.id, activity]));

  for (const activity of next) {
    activitiesById.set(activity.id, activity);
  }

  return [...activitiesById.values()];
}

function addUniqueBuildings(current: Building[], next: readonly Building[]) {
  const buildingsById = new Map(current.map((building) => [building.id, building]));

  for (const building of next) {
    if (isValidBuilding(building)) {
      buildingsById.set(building.id, building);
    }
  }

  return [...buildingsById.values()];
}

function isValidBuilding(building: Building) {
  return Number.isFinite(building.latitude) && Number.isFinite(building.longitude);
}
