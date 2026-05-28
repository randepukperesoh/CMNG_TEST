"use client";

import { RotateCcw } from "lucide-react";

import { type OrganisationFiltersType } from "@/entities/organisation";
import { Button } from "@/shared/ui/button";
import { Card } from "@/shared/ui/card";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";

import { FILTERS_CONFIG } from "../model/config";
import { useOrganisationFilterParams } from "../model/use-organisation-filter-params";
import { FilterSelect } from "./filter-select";
import { useOrganisationFilterHandlers } from "./use-organisation-filter-handlers";
import { useOrganisationFilterOptions } from "./use-organisation-filter-options";

type OrganisationFiltersProps = {
  filters: OrganisationFiltersType;
};

export const OrganisationFilters = ({ filters }: OrganisationFiltersProps) => {
  const { activity, building } = FILTERS_CONFIG.selects;
  const { activityOptions, buildingOptions } = useOrganisationFilterOptions();
  const { resetFilters, setActivity, setBuilding, setSearch, values } = useOrganisationFilterParams(
    { filters },
  );
  const { handleActivityChange, handleBuildingChange, handleResetFilters, scheduleSearch } =
    useOrganisationFilterHandlers({
      resetFilters,
      setActivity,
      setBuilding,
      setSearch,
    });

  return (
    <Card className="flex w-full flex-col gap-4 p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-lg font-semibold">{FILTERS_CONFIG.title}</h2>
        <Button onClick={handleResetFilters} size="sm" type="button" variant="outline">
          <RotateCcw aria-hidden="true" className="size-4" />
          {FILTERS_CONFIG.resetLabel}
        </Button>
      </div>

      <div className="grid min-w-0 gap-2">
        <Label htmlFor="organisation-filter-search">{FILTERS_CONFIG.input.label}</Label>
        <Input
          defaultValue={values.search}
          id="organisation-filter-search"
          key={values.search}
          onChange={(event) => scheduleSearch(event.target.value)}
          placeholder={values.searchPlaceholder}
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <FilterSelect
          label={activity.label}
          id="organisation-filter-activity"
          onValueChange={handleActivityChange}
          options={activityOptions}
          placeholder={activity.placeholder}
          value={values.activity}
        />
        <FilterSelect
          label={building.label}
          id="organisation-filter-building"
          onValueChange={handleBuildingChange}
          options={buildingOptions}
          placeholder={building.placeholder}
          value={values.building}
        />
      </div>
    </Card>
  );
};
