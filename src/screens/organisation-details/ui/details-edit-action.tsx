"use client";

import { Edit } from "lucide-react";

import type { Organisation } from "@/entities/organisation/model/types";
import { OrganisationEditorDialog } from "@/features/organisation-editor";
import { Button } from "@/shared/ui/button";

import { DETAILS_LABELS } from "./details-labels";

type DetailsEditActionProps = {
  organisation: Organisation;
};

export function DetailsEditAction({ organisation }: DetailsEditActionProps) {
  return (
    <OrganisationEditorDialog mode="edit" organisation={organisation}>
      {({ open }) => (
        <Button onClick={open} type="button" variant="outline">
          <Edit aria-hidden="true" className="size-4" />
          {DETAILS_LABELS.edit}
        </Button>
      )}
    </OrganisationEditorDialog>
  );
}
