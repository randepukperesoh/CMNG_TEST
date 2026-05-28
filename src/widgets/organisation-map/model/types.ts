export type OrganisationMapMarker = {
  address?: string;
  id: number;
  organisations: {
    id: number;
    name: string;
  }[];
  position: [number, number];
};

export type OrganisationMapMarkerPosition = OrganisationMapMarker["position"];
