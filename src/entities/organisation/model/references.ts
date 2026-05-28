import type { Activity, Building, Organisation } from "./types";

export type OrganisationReferences = {
  activities: Activity[];
  buildings: Building[];
};

export type ActivityTreeNode = Activity & {
  children: ActivityTreeNode[];
  level: number;
};

export type FlatActivityTreeItem = {
  activity: Activity;
  level: number;
};

const EMPTY_REFERENCES: OrganisationReferences = {
  activities: [],
  buildings: [],
};

const MAX_ACTIVITY_TREE_DEPTH = 3;

export function getOrganisationReferences({
  buildings = [],
  organisations,
  organisation,
}: {
  buildings?: readonly Building[];
  organisations: readonly Organisation[];
  organisation?: Organisation | undefined;
}): OrganisationReferences {
  const references = getReferencesFromOrganisations([
    ...(organisation ? [organisation] : []),
    ...organisations,
  ]);

  return {
    ...references,
    buildings: addUniqueBuildings(references.buildings, buildings),
  };
}

export function getActivityTree(
  activities: readonly Activity[],
  maxDepth = MAX_ACTIVITY_TREE_DEPTH,
) {
  const activitiesById = new Map(activities.map((activity) => [activity.id, activity]));
  const childrenByParentId = new Map<number, Activity[]>();
  const rootActivities: Activity[] = [];

  for (const activity of activities) {
    const parentId = activity.parent_id;

    if (parentId === null || parentId === undefined || !activitiesById.has(parentId)) {
      rootActivities.push(activity);
      continue;
    }

    childrenByParentId.set(parentId, [...(childrenByParentId.get(parentId) ?? []), activity]);
  }

  return rootActivities.map((activity) =>
    getActivityTreeNode({
      activity,
      childrenByParentId,
      level: 1,
      maxDepth,
    }),
  );
}

export function flattenActivityTree(nodes: readonly ActivityTreeNode[]): FlatActivityTreeItem[] {
  return nodes.flatMap<FlatActivityTreeItem>((node) => [
    {
      activity: node,
      level: node.level,
    },
    ...flattenActivityTree(node.children),
  ]);
}

function getReferencesFromOrganisations(
  organisations: readonly Organisation[],
): OrganisationReferences {
  if (organisations.length === 0) {
    return EMPTY_REFERENCES;
  }

  return organisations.reduce<OrganisationReferences>(
    (references, organisation) => ({
      activities: addUniqueActivities(references.activities, organisation.activities),
      buildings: organisation.building
        ? addUniqueBuildings(references.buildings, [organisation.building])
        : references.buildings,
    }),
    EMPTY_REFERENCES,
  );
}

function getActivityTreeNode({
  activity,
  childrenByParentId,
  level,
  maxDepth,
}: {
  activity: Activity;
  childrenByParentId: Map<number, Activity[]>;
  level: number;
  maxDepth: number;
}): ActivityTreeNode {
  const children =
    level >= maxDepth
      ? []
      : (childrenByParentId.get(activity.id) ?? []).map((childActivity) =>
          getActivityTreeNode({
            activity: childActivity,
            childrenByParentId,
            level: level + 1,
            maxDepth,
          }),
        );

  return {
    ...activity,
    children,
    level,
  };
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
