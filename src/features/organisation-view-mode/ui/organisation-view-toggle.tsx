"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { Button } from "@/shared/ui/button";

import { getOrganisationViewModeUrl } from "../model/index.helpers";
import type { OrganisationViewMode } from "../model/view-mode";
import { VIEW_OPTIONS } from "../model/config";

type OrganisationViewToggleProps = {
  value: OrganisationViewMode;
};

export const OrganisationViewToggle = ({ value }: OrganisationViewToggleProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const setViewMode = (nextValue: OrganisationViewMode) => {
    const url = getOrganisationViewModeUrl({
      pathname,
      searchParamsString: searchParams?.toString() ?? "",
      value: nextValue,
    });

    router.replace(url, {
      scroll: false,
    });
  };

  return (
    <div className="bg-card flex w-fit rounded-md border p-1" role="group">
      {VIEW_OPTIONS.map(({ icon: Icon, label, value: optionValue }) => (
        <Button
          aria-pressed={value === optionValue}
          key={optionValue}
          onClick={() => setViewMode(optionValue)}
          size="sm"
          type="button"
          variant={value === optionValue ? "secondary" : "ghost"}
        >
          <Icon aria-hidden="true" className="size-4" />
          {label}
        </Button>
      ))}
    </div>
  );
};
