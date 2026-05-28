import type { Organisation } from "@/entities/organisation/model/types";

import type { OrganisationMapMarker } from "./types";

function isValidCoordinate(value: number) {
  return Number.isFinite(value);
}

export function getOrganisationMapMarkers(organisations: Organisation[]): OrganisationMapMarker[] {
  const markersByBuildingId = new Map<number, OrganisationMapMarker>();

  for (const organisation of organisations) {
    const { building } = organisation;

    if (
      !building ||
      !isValidCoordinate(building.latitude) ||
      !isValidCoordinate(building.longitude)
    ) {
      continue;
    }

    const marker = markersByBuildingId.get(building.id);

    if (marker) {
      marker.organisations.push({
        id: organisation.id,
        name: organisation.name,
      });
      continue;
    }

    markersByBuildingId.set(building.id, {
      address: building.address,
      id: building.id,
      organisations: [
        {
          id: organisation.id,
          name: organisation.name,
        },
      ],
      position: [building.latitude, building.longitude],
    });
  }

  return [...markersByBuildingId.values()];
}
