import { GitBranch, MapIcon } from "lucide-react";

import type { Organisation } from "@/entities/organisation/model/types";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/ui/tabs";
import { OrganisationActivityTree } from "@/widgets/organisation-activity-tree";
import { OrganisationLocationMap } from "@/widgets/organisation-location-map";

import { DETAILS_LABELS } from "./details-labels";

type DetailsTabsProps = {
  organisation: Organisation;
};

export function DetailsTabs({ organisation }: DetailsTabsProps) {
  return (
    <Tabs className="min-w-0" defaultValue="map">
      <TabsList aria-label={DETAILS_LABELS.activities} className="grid w-full grid-cols-2">
        <TabsTrigger value="map">
          <MapIcon aria-hidden="true" className="size-4" />
          {DETAILS_LABELS.tabMap}
        </TabsTrigger>
        <TabsTrigger value="activityTree">
          <GitBranch aria-hidden="true" className="size-4" />
          {DETAILS_LABELS.tabActivityTree}
        </TabsTrigger>
      </TabsList>

      <TabsContent value="map">
        <OrganisationLocationMap organisation={organisation} />
      </TabsContent>
      <TabsContent value="activityTree">
        <OrganisationActivityTree organisation={organisation} />
      </TabsContent>
    </Tabs>
  );
}
