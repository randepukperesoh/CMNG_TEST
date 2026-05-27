import type { Organisation } from "@/entities/organisation/model/types";

export type OrganisationLocationMarker = {
  address?: string;
  name: string;
  position: [number, number];
};

function isValidCoordinate(value: number) {
  return Number.isFinite(value);
}

export function getOrganisationLocationMarker(
  organisation: Organisation,
): OrganisationLocationMarker | undefined {
  const { building } = organisation;

  if (
    !building ||
    !isValidCoordinate(building.latitude) ||
    !isValidCoordinate(building.longitude)
  ) {
    return undefined;
  }

  return {
    address: building.address,
    name: organisation.name,
    position: [building.latitude, building.longitude],
  };
}
