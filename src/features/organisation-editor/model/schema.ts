import { z } from "zod";

import { ORGANISATION_EDITOR_VALIDATION_COPY } from "./config";

const activitySchema = z.object({
  id: z.number().finite(),
  name: z.string(),
  parent_id: z.number().finite().nullable().optional(),
});

const buildingSchema = z.object({
  address: z.string(),
  id: z.number().finite(),
  latitude: z.number().finite(),
  longitude: z.number().finite(),
});

const organisationPhoneSchema = z.object({
  phone_number: z.string(),
});

const organisationSchema = z.object({
  activities: z.array(activitySchema),
  building: buildingSchema.optional(),
  id: z.number().finite(),
  name: z.string(),
  phones: z.array(organisationPhoneSchema),
});

export const organisationEditorSchema = z.object({
  activityIds: z.array(z.string()).min(1, ORGANISATION_EDITOR_VALIDATION_COPY.activities),
  buildingId: z.string().min(1, ORGANISATION_EDITOR_VALIDATION_COPY.building),
  name: z.string().trim().min(2, ORGANISATION_EDITOR_VALIDATION_COPY.name),
  phones: z
    .array(z.object({ value: z.string().trim().min(5, ORGANISATION_EDITOR_VALIDATION_COPY.phone) }))
    .min(1),
});

const selectedOrganisationEditorReferencesSchema = z.object({
  activities: z.array(activitySchema),
  building: buildingSchema.optional(),
});

export const organisationEditorDraftSchema = z.object({
  id: z.number().finite(),
  mode: z.enum(["create", "edit"]),
  references: selectedOrganisationEditorReferencesSchema,
  source: organisationSchema.optional(),
  updatedAt: z.number().finite(),
  values: organisationEditorSchema,
});

export type OrganisationEditorFormValues = z.infer<typeof organisationEditorSchema>;
