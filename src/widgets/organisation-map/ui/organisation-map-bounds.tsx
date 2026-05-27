"use client";

import type { LatLngExpression } from "leaflet";
import { useEffect } from "react";
import { useMap } from "react-leaflet";

import type { OrganisationMapMarkerPosition } from "../model/types";

export const DEFAULT_MAP_CENTER: LatLngExpression = [55.751244, 37.618423];
export const DEFAULT_MAP_ZOOM = 11;

const SINGLE_MARKER_ZOOM = 15;
const MAX_BOUNDS_ZOOM = 15;

type OrganisationMapBoundsProps = {
  positions: OrganisationMapMarkerPosition[];
};

export function OrganisationMapBounds({ positions }: OrganisationMapBoundsProps) {
  const map = useMap();

  useEffect(() => {
    if (positions.length === 0) {
      map.setView(DEFAULT_MAP_CENTER, DEFAULT_MAP_ZOOM);
      return;
    }

    if (positions.length === 1) {
      const position = positions[0];

      if (position) {
        map.setView(position, SINGLE_MARKER_ZOOM);
      }

      return;
    }

    map.fitBounds(positions, {
      maxZoom: MAX_BOUNDS_ZOOM,
      padding: [40, 40],
    });
  }, [map, positions]);

  return null;
}
