import { GitBranch, Tags } from "lucide-react";

import type { Organisation } from "@/entities/organisation/model/types";
import { Badge } from "@/shared/ui/badge";
import { Card, CardContent } from "@/shared/ui/card";

const ACTIVITY_TREE_LABELS = {
  empty: "Виды деятельности не указаны",
  root: "Организация",
} as const;

type OrganisationActivityTreeProps = {
  organisation: Organisation;
};

export function OrganisationActivityTree({ organisation }: OrganisationActivityTreeProps) {
  if (organisation.activities.length === 0) {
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

          <ul className="border-border ml-4 grid gap-3 border-l pl-5">
            {organisation.activities.map((activity) => (
              <li className="relative" key={activity.id}>
                <span className="bg-border absolute top-4 -left-5 h-px w-4" />
                <div className="flex items-center gap-3">
                  <span className="bg-secondary text-secondary-foreground flex size-8 items-center justify-center rounded-md">
                    <Tags aria-hidden="true" className="size-4" />
                  </span>
                  <Badge variant="secondary">{activity.name}</Badge>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
