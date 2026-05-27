import { OrganisationList } from "@/widgets/organisation-list";
import { OrganisationMap } from "@/widgets/organisation-map";
import type { OrganisationFiltersType } from "@/entities/organisation";
import { OrganisationFilters } from "@/features/organisation-filters";
import {
  OrganisationViewToggle,
  type OrganisationViewMode,
} from "@/features/organisation-view-mode";

type HomePageProps = {
  filters: OrganisationFiltersType;
  page: number;
  viewMode: OrganisationViewMode;
};

export const HomePage = ({ filters, page, viewMode }: HomePageProps) => {
  const isMapView = viewMode === "map";

  return (
    <main className="flex min-h-[calc(100vh-4rem)] flex-col gap-4 px-4 py-8 sm:px-6 lg:px-8">
      <OrganisationFilters filters={filters} />
      <div className="flex justify-end">
        <OrganisationViewToggle value={viewMode} />
      </div>

      {isMapView && (
        <section className="grid min-h-0 gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(22rem,35%)]">
          <OrganisationMap filters={filters} />
          <aside className="min-h-0 lg:max-h-[calc(100vh-14rem)] lg:overflow-y-auto lg:pr-1">
            <OrganisationList filters={filters} page={page} />
          </aside>
        </section>
      )}
      {!isMapView && <OrganisationList filters={filters} page={page} />}
    </main>
  );
};
