export type Activity = {
  id: number;
  name: string;
  parent_id?: number | null | undefined;
};

export type Building = {
  address: string;
  id: number;
  latitude: number;
  longitude: number;
};

type OrganisationPhone = {
  phone_number: string;
};

export type Organisation = {
  activities: Activity[];
  building?: Building | undefined;
  id: number;
  name: string;
  phones: OrganisationPhone[];
};

export type BuildingOrganisationsResponse = {
  building_id: number;
  organizations: Organisation[];
};

export type ActivityOrganisationsResponse = {
  activity_id: number;
  organizations: Organisation[];
};

export type BuildingsAndOrganisationsResponse = {
  buildings: Building[];
  organizations: Organisation[];
};
