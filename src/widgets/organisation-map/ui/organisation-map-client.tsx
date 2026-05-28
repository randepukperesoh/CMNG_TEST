"use client";

import Link from "next/link";
import { useMemo } from "react";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import { useQuery } from "@tanstack/react-query";

import { organisationQueries, type OrganisationFiltersType } from "@/entities/organisation";
import { useOrganisationsWithLocalDrafts } from "@/features/organisation-editor";

import { getOrganisationMapMarkers } from "../model/markers";
import {
  DEFAULT_MAP_CENTER,
  DEFAULT_MAP_ZOOM,
  OrganisationMapBounds,
} from "./organisation-map-bounds";
import { OrganisationMapStatus } from "./organisation-map-status";
import { MAP_LABELS, markerIcon } from "./index.helpers";

type OrganisationMapClientProps = {
  filters: OrganisationFiltersType;
};

export const OrganisationMapClient = ({ filters }: OrganisationMapClientProps) => {
  const { data = [], isError, isFetching } = useQuery(organisationQueries.list(filters));
  const dataWithDrafts = useOrganisationsWithLocalDrafts({
    filters,
    organisations: isError ? [] : data,
  });
  const markers = useMemo(() => getOrganisationMapMarkers(dataWithDrafts), [dataWithDrafts]);
  const visibleMarkers = useMemo(() => (isError ? [] : markers), [isError, markers]);
  const positions = useMemo(
    () => visibleMarkers.map((marker) => marker.position),
    [visibleMarkers],
  );

  return (
    <div className="bg-muted relative z-0 h-[480px] w-full overflow-hidden rounded-lg border lg:h-full lg:min-h-[calc(100vh-14rem)]">
      <MapContainer
        center={DEFAULT_MAP_CENTER}
        className="h-full w-full"
        scrollWheelZoom
        zoom={DEFAULT_MAP_ZOOM}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <OrganisationMapBounds positions={positions} />

        {visibleMarkers.map((marker) => (
          <Marker icon={markerIcon} key={marker.id} position={marker.position}>
            <Popup>
              <div className="grid min-w-48 gap-2">
                {marker.address ? <strong>{marker.address}</strong> : null}
                <span className="text-muted-foreground text-xs">
                  {getOrganisationsCountLabel(marker.organisations.length)}
                </span>
                <ul className="grid gap-1">
                  {marker.organisations.map((organisation) => (
                    <li key={organisation.id}>
                      <Link
                        className="text-primary text-sm hover:underline"
                        href={`/organisations/${organisation.id}`}
                      >
                        {organisation.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {!isError && isFetching ? (
        <OrganisationMapStatus>{MAP_LABELS.loading}</OrganisationMapStatus>
      ) : null}
      {isError ? <OrganisationMapStatus>{MAP_LABELS.error}</OrganisationMapStatus> : null}
      {!isFetching && !isError && visibleMarkers.length === 0 ? (
        <OrganisationMapStatus>{MAP_LABELS.empty}</OrganisationMapStatus>
      ) : null}
    </div>
  );
};

function getOrganisationsCountLabel(count: number) {
  return `Организаций в здании: ${count}`;
}
