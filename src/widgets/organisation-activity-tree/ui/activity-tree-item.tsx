import { Tags } from "lucide-react";

import type { ActivityTreeNode } from "@/entities/organisation";
import { Badge } from "@/shared/ui/badge";

const ACTIVITY_NODE_PADDING = {
  1: "ml-4",
  2: "ml-8",
  3: "ml-12",
} as const;

type ActivityTreeItemProps = {
  activity: ActivityTreeNode;
};

export function ActivityTreeItem({ activity }: ActivityTreeItemProps) {
  return (
    <li className="grid gap-3">
      <div
        className={`border-border relative border-l pl-5 ${ACTIVITY_NODE_PADDING[getNodeLevel(activity.level)]}`}
      >
        <span className="bg-border absolute top-4 left-0 h-px w-4" />
        <div className="flex items-center gap-3">
          <span className="bg-secondary text-secondary-foreground flex size-8 items-center justify-center rounded-md">
            <Tags aria-hidden="true" className="size-4" />
          </span>
          <Badge variant="secondary">{activity.name}</Badge>
        </div>
      </div>

      {activity.children.length > 0 ? (
        <ul className="grid gap-3">
          {activity.children.map((childActivity) => (
            <ActivityTreeItem activity={childActivity} key={childActivity.id} />
          ))}
        </ul>
      ) : null}
    </li>
  );
}

function getNodeLevel(level: number): keyof typeof ACTIVITY_NODE_PADDING {
  if (level === 2 || level === 3) {
    return level;
  }

  return 1;
}
