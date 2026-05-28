import { GitBranch } from "lucide-react";

import { getActivityTree } from "@/entities/organisation";
import type { Organisation } from "@/entities/organisation/model/types";
import { Card, CardContent } from "@/shared/ui/card";

import { ActivityTreeItem } from "./activity-tree-item";

const ACTIVITY_TREE_LABELS = {
  empty: "Виды деятельности не указаны",
  root: "Организация",
} as const;

type OrganisationActivityTreeProps = {
  organisation: Organisation;
};

export function OrganisationActivityTree({ organisation }: OrganisationActivityTreeProps) {
  const activityTree = getActivityTree(organisation.activities);

  if (activityTree.length === 0) {
    return (
      <Card>
        <CardContent className="text-muted-foreground py-8 text-center text-sm">
          {ACTIVITY_TREE_LABELS.empty}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent>
        <div className="grid gap-4">
          <div className="flex items-center gap-3">
            <span className="bg-primary/10 text-primary flex size-9 items-center justify-center rounded-md">
              <GitBranch aria-hidden="true" className="size-4" />
            </span>
            <div className="grid gap-1">
              <span className="text-muted-foreground text-xs">{ACTIVITY_TREE_LABELS.root}</span>
              <strong>{organisation.name}</strong>
            </div>
          </div>

          <ul className="grid gap-3">
            {activityTree.map((activity) => (
              <ActivityTreeItem activity={activity} key={activity.id} />
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
