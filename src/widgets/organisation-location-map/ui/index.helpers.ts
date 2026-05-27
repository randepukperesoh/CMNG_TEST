import L from "leaflet";

export const LOCATION_MAP_LABELS = {
  empty: "У организации нет координат для отображения на карте",
} as const;

export const locationMarkerIcon = L.divIcon({
  className: "organisation-map-marker",
  html: "<span></span>",
  iconAnchor: [9, 9],
  iconSize: [18, 18],
  popupAnchor: [0, -10],
});
