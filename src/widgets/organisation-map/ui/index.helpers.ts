import L from "leaflet";

export const MAP_LABELS = {
  empty: "У организаций нет координат для отображения на карте",
  error: "Не удалось загрузить точки на карте",
  loading: "Обновляем карту...",
} as const;

export const markerIcon = L.divIcon({
  className: "organisation-map-marker",
  html: "<span></span>",
  iconAnchor: [9, 9],
  iconSize: [18, 18],
  popupAnchor: [0, -10],
});
