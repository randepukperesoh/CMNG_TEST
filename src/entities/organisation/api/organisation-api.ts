import type { OrganisationFilters } from "../model/filters";
import { getOrganisationReferences } from "../model/references";
import {
  getBuildingsAndOrganisations,
  getOrganisationsById,
  getOrganisationsByActivityId,
  getOrganisationsByArea,
  getOrganisationsByBuilding,
  searchOrganisationsByActivityName,
  searchOrganisationsByName,
} from "./index.helpers";

export async function getOrganisations(filters: OrganisationFilters) {
  if (filters.organisationId !== undefined) {
    return getOrganisationsById(filters.organisationId);
  }

  if (filters.buildingId !== undefined) {
    return getOrganisationsByBuilding(filters.buildingId);
  }

  if (filters.activityId !== undefined) {
    return getOrganisationsByActivityId(filters.activityId);
  }

  if (filters.activityName) {
    return searchOrganisationsByActivityName(filters.activityName);
  }

  if (filters.name) {
    return searchOrganisationsByName(filters.name);
  }

  return getOrganisationsByArea();
}

export async function getOrganisationReferencesData() {
  const data = await getBuildingsAndOrganisations();

  return getOrganisationReferences({
    buildings: data.buildings,
    organisations: data.organizations,
  });
}
