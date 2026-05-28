import { apiRequest } from "@/shared/api/client";
import type {
  ActivityOrganisationsResponse,
  BuildingOrganisationsResponse,
  BuildingsAndOrganisationsResponse,
  Organisation,
} from "../model/types";

const ORGANISATION_API_PATHS = {
  activitySearch: "/api/v1/organizations/by-activity/search",
  areaSearch: "/api/v1/buildings/search_area",
  byActivity: (activityId: number) => `/api/v1/organizations/by-activity/${activityId}`,
  byBuilding: (buildingId: number) => `/api/v1/organizations/by-building/${buildingId}`,
  byId: "/api/v1/organizations",
  nameSearch: "/api/v1/organizations/search",
} as const;

export function getOrganisationById(organisationId: number) {
  return apiRequest<Organisation>({
    method: "GET",
    params: {
      organization_id: organisationId,
    },
    url: ORGANISATION_API_PATHS.byId,
  });
}

export async function getOrganisationsById(organisationId: number) {
  const organisation = await getOrganisationById(organisationId);
  return [organisation];
}

export async function getOrganisationsByBuilding(buildingId: number) {
  const data = await apiRequest<BuildingOrganisationsResponse>({
    method: "GET",
    url: ORGANISATION_API_PATHS.byBuilding(buildingId),
  });

  return data.organizations;
}

export async function getOrganisationsByActivityId(activityId: number) {
  const data = await apiRequest<ActivityOrganisationsResponse>({
    method: "GET",
    url: ORGANISATION_API_PATHS.byActivity(activityId),
  });

  return data.organizations;
}

export function searchOrganisationsByActivityName(activityName: string) {
  return apiRequest<Organisation[]>({
    method: "GET",
    params: {
      name: activityName,
    },
    url: ORGANISATION_API_PATHS.activitySearch,
  });
}

export function searchOrganisationsByName(name: string) {
  return apiRequest<Organisation[]>({
    method: "GET",
    params: {
      name,
    },
    url: ORGANISATION_API_PATHS.nameSearch,
  });
}

export async function getOrganisationsByArea() {
  const data = await apiRequest<BuildingsAndOrganisationsResponse>({
    method: "GET",
    url: ORGANISATION_API_PATHS.areaSearch,
  });

  return data.organizations;
}

export function getBuildingsAndOrganisations() {
  return apiRequest<BuildingsAndOrganisationsResponse>({
    method: "GET",
    url: ORGANISATION_API_PATHS.areaSearch,
  });
}
