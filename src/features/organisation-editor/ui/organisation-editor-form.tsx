"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo } from "react";
import { useForm } from "react-hook-form";

import type { Organisation } from "@/entities/organisation/model/types";
import { ConfigurableForm, type ConfigurableFormConfig } from "@/shared/ui/configurable-form";

import { ORGANISATION_EDITOR_FORM_COPY } from "../model/config";
import { getOrganisationEditorDefaultValues } from "../model/index.helpers";
import {
  getActivityOptions,
  getBuildingOptions,
  type OrganisationEditorReferences,
} from "../model/options";
import { organisationEditorSchema, type OrganisationEditorFormValues } from "../model/schema";
import { ActivityTreeField } from "./activity-tree-field";
import { PhoneFields } from "./phone-fields";

type OrganisationEditorFormProps = {
  formId: string;
  mode: "create" | "edit";
  onCancel: () => void;
  onSave: (values: OrganisationEditorFormValues) => void;
  organisation?: Organisation | undefined;
  references: OrganisationEditorReferences;
};

export function OrganisationEditorForm({
  formId,
  mode,
  onCancel,
  onSave,
  organisation,
  references,
}: OrganisationEditorFormProps) {
  const defaultValues = useMemo(
    () => getOrganisationEditorDefaultValues(organisation),
    [organisation],
  );
  const activityOptions = useMemo(() => getActivityOptions(references), [references]);
  const buildingOptions = useMemo(() => getBuildingOptions(references), [references]);
  const form = useForm<OrganisationEditorFormValues>({
    defaultValues,
    mode: "onChange",
    resolver: zodResolver(organisationEditorSchema),
  });
  const config = useMemo<ConfigurableFormConfig<OrganisationEditorFormValues>>(
    () => ({
      actions: {
        cancelLabel: ORGANISATION_EDITOR_FORM_COPY.actions.cancel,
        isSubmitDisabled: (currentForm) =>
          !currentForm.formState.isValid || (mode === "edit" && !currentForm.formState.isDirty),
        onCancel,
        submitLabel: ORGANISATION_EDITOR_FORM_COPY.actions.submit,
      },
      fields: [
        {
          label: ORGANISATION_EDITOR_FORM_COPY.fields.name.label,
          name: "name",
          placeholder: ORGANISATION_EDITOR_FORM_COPY.fields.name.placeholder,
          type: "text",
        },
        {
          id: "phones",
          render: (currentForm) => (
            <PhoneFields
              control={currentForm.control}
              copy={ORGANISATION_EDITOR_FORM_COPY.fields.phones}
            />
          ),
          type: "custom",
        },
        {
          label: ORGANISATION_EDITOR_FORM_COPY.fields.building.label,
          name: "buildingId",
          options: buildingOptions,
          placeholder: ORGANISATION_EDITOR_FORM_COPY.fields.building.placeholder,
          type: "select",
        },
        {
          id: "activityIds",
          render: (currentForm) => (
            <ActivityTreeField
              control={currentForm.control}
              copy={ORGANISATION_EDITOR_FORM_COPY.fields.activities}
              options={activityOptions}
            />
          ),
          type: "custom",
        },
      ],
      formId,
    }),
    [activityOptions, buildingOptions, formId, mode, onCancel],
  );

  return <ConfigurableForm config={config} form={form} onSubmit={onSave} />;
}
