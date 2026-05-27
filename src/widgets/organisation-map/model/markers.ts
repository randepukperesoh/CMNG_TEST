import type { Organisation } from "@/entities/organisation/model/types";

import type { OrganisationMapMarker } from "./types";

function isValidCoordinate(value: number) {
  return Number.isFinite(value);
}

export function getOrganisationMapMarkers(organisations: Organisation[]): OrganisationMapMarker[] {
  return organisations.flatMap((organisation) => {
    const { building } = organisation;

    if (
      !building ||
      !isValidCoordinate(building.latitude) ||
      !isValidCoordinate(building.longitude)
    ) {
      return [];
    }

    return {
      address: building.address,
      id: organisation.id,
      name: organisation.name,
      position: [building.latitude, building.longitude],
    };
  });
}
