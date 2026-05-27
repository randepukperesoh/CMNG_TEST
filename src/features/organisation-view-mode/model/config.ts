import { List, Map } from "lucide-react";
import type { OrganisationViewMode } from "./index.helpers";

export const VIEW_OPTIONS = [
  {
    icon: List,
    label: "Список",
    value: "list",
  },
  {
    icon: Map,
    label: "Карта",
    value: "map",
  },
] as const satisfies readonly {
  icon: typeof List;
  label: string;
  value: OrganisationViewMode;
}[];
