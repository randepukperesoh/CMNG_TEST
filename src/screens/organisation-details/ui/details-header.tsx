import { Building2, Edit } from "lucide-react";

import type { Organisation } from "@/entities/organisation/model/types";
import { Button } from "@/shared/ui/button";

import { DETAILS_LABELS } from "./details-labels";

type DetailsHeaderProps = {
  organisation: Organisation;
};

export function DetailsHeader({ organisation }: DetailsHeaderProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div className="grid gap-2">
        <div className="text-muted-foreground flex items-center gap-2 text-sm">
          <Building2 aria-hidden="true" className="size-4" />
          {DETAILS_LABELS.organisation}
        </div>
        <h1 className="text-2xl font-semibold">{organisation.name}</h1>
      </div>

      <Button disabled type="button" variant="outline">
        <Edit aria-hidden="true" className="size-4" />
        {DETAILS_LABELS.edit}
      </Button>
    </div>
  );
}
