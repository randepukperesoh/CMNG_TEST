"use client";

import dynamic from "next/dynamic";

import type { OrganisationFiltersType } from "@/entities/organisation";
import { Card } from "@/shared/ui/card";
import { Skeleton } from "@/shared/ui/skeleton";

type OrganisationMapProps = {
  filters: OrganisationFiltersType;
};

const OrganisationMapClient = dynamic(
  () =>
    import("./organisation-map-client").then((module) => ({
      default: module.OrganisationMapClient,
    })),
  {
    loading: () => (
      <Card className="h-[480px] w-full overflow-hidden p-4 lg:h-full lg:min-h-[calc(100vh-14rem)]">
        <Skeleton className="h-full w-full" />
      </Card>
    ),
    ssr: false,
  },
);

export const OrganisationMap = ({ filters }: OrganisationMapProps) => {
  return <OrganisationMapClient filters={filters} />;
};
