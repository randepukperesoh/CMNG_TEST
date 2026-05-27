"use client";

import dynamic from "next/dynamic";

import type { Organisation } from "@/entities/organisation/model/types";
import { Card } from "@/shared/ui/card";
import { Skeleton } from "@/shared/ui/skeleton";

type OrganisationLocationMapProps = {
  organisation: Organisation;
};

const OrganisationLocationMapClient = dynamic(
  () =>
    import("./organisation-location-map-client").then((module) => ({
      default: module.OrganisationLocationMapClient,
    })),
  {
    loading: () => (
      <Card className="h-[360px] w-full overflow-hidden p-4 lg:h-[480px] xl:h-[560px]">
        <Skeleton className="h-full w-full" />
      </Card>
    ),
    ssr: false,
  },
);

export function OrganisationLocationMap({ organisation }: OrganisationLocationMapProps) {
  return <OrganisationLocationMapClient organisation={organisation} />;
}
