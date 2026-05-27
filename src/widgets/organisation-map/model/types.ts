export type OrganisationMapMarker = {
  address?: string;
  id: number;
  name: string;
  position: [number, number];
};

export type OrganisationMapMarkerPosition = OrganisationMapMarker["position"];
