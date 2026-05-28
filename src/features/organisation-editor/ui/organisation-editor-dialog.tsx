"use client";

import { useId, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";

import { organisationQueries } from "@/entities/organisation";
import type { Organisation } from "@/entities/organisation/model/types";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";

import {
  ORGANISATION_EDITOR_DIALOG_COPY,
  ORGANISATION_EDITOR_REFERENCE_COPY,
} from "../model/config";
import {
  getOrganisationEditorReferences,
  getSelectedOrganisationEditorReferences,
} from "../model/options";
import type { OrganisationEditorFormValues } from "../model/schema";
import { useOrganisationEditorStore } from "../model/store";
import { OrganisationEditorForm } from "./organisation-editor-form";
import { OrganisationEditorFormSkeleton } from "./organisation-editor-form-skeleton";

type OrganisationEditorDialogRenderProps = {
  isOpen: boolean;
  open: () => void;
};

type OrganisationEditorDialogProps = {
  children: (props: OrganisationEditorDialogRenderProps) => ReactNode;
  mode: "create" | "edit";
  organisation?: Organisation | undefined;
};

export function OrganisationEditorDialog({
  children,
  mode,
  organisation,
}: OrganisationEditorDialogProps) {
  const [open, setOpen] = useState(false);
  const formId = useId();
  const router = useRouter();
  const { saveDraft } = useOrganisationEditorStore();
  const referencesQuery = useQuery({
    ...organisationQueries.references(),
    enabled: open,
  });
  const references = getOrganisationEditorReferences({
    organisations: [],
    organisation,
    references: referencesQuery.data,
  });

  const handleSave = (values: OrganisationEditorFormValues) => {
    saveDraft({
      mode,
      organisation,
      references: getSelectedOrganisationEditorReferences({
        references,
        values,
      }),
      values,
    });
    setOpen(false);
    if (mode === "create") {
      router.push("/");
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {children({
        isOpen: open,
        open: () => setOpen(true),
      })}

      <DialogContent>
        <DialogHeader>
          <DialogTitle>{ORGANISATION_EDITOR_DIALOG_COPY[mode].title}</DialogTitle>
          <DialogDescription>{ORGANISATION_EDITOR_DIALOG_COPY[mode].description}</DialogDescription>
        </DialogHeader>

        {referencesQuery.isPending ? <OrganisationEditorFormSkeleton /> : null}
        {referencesQuery.isError ? (
          <p className="text-destructive text-sm">{ORGANISATION_EDITOR_REFERENCE_COPY.error}</p>
        ) : null}
        {referencesQuery.isSuccess ? (
          <OrganisationEditorForm
            formId={formId}
            mode={mode}
            onCancel={() => setOpen(false)}
            onSave={handleSave}
            organisation={organisation}
            references={references}
          />
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
