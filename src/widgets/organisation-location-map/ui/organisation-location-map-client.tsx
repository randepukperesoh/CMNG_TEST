"use client";

import { useEffect } from "react";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";

import type { Organisation } from "@/entities/organisation/model/types";
import { Card, CardContent } from "@/shared/ui/card";

import { getOrganisationLocationMarker } from "../model/markers";
import { LOCATION_MAP_LABELS, locationMarkerIcon } from "./index.helpers";

type OrganisationLocationMapClientProps = {
  organisation: Organisation;
};

const DEFAULT_ZOOM = 16;

export function OrganisationLocationMapClient({
  organisation,
}: OrganisationLocationMapClientProps) {
  const marker = getOrganisationLocationMarker(organisation);

  if (!marker) {
    return (
      <Card className="h-[360px] w-full lg:h-[480px] xl:h-[560px]">
        <CardContent className="text-muted-foreground flex h-full items-center justify-center text-center text-sm">
          {LOCATION_MAP_LABELS.empty}
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="bg-muted relative z-0 h-[360px] w-full overflow-hidden rounded-lg border lg:h-[480px] xl:h-[560px]">
      <MapContainer
        center={marker.position}
        className="h-full w-full"
        scrollWheelZoom
        zoom={DEFAULT_ZOOM}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <OrganisationLocationMapCenter position={marker.position} />
        <Marker icon={locationMarkerIcon} position={marker.position}>
          <Popup>
            <div className="grid gap-1">
              <strong>{marker.name}</strong>
              {marker.address ? <span>{marker.address}</span> : null}
            </div>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}

function OrganisationLocationMapCenter({ position }: { position: [number, number] }) {
  const map = useMap();
  const [latitude, longitude] = position;

  useEffect(() => {
    map.setView([latitude, longitude], DEFAULT_ZOOM);
  }, [latitude, longitude, map]);

  return null;
}
