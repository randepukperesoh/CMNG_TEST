import type { Organisation } from "@/entities/organisation/model/types";

import type { OrganisationEditorFormValues } from "./schema";

export function getOrganisationEditorDefaultValues(
  organisation?: Organisation,
): OrganisationEditorFormValues {
  return {
    activityIds: organisation?.activities.map((activity) => String(activity.id)) ?? [],
    buildingId: organisation?.building ? String(organisation.building.id) : "",
    name: organisation?.name ?? "",
    phones:
      organisation && organisation.phones.length > 0
        ? organisation.phones.map(({ phone_number }) => ({ value: phone_number }))
        : [{ value: "" }],
  };
}
