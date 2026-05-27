export const ORGANISATION_VIEW_MODE_PARAM = "view";

const ORGANISATION_VIEW_MODES = ["list", "map"] as const;

export type OrganisationViewMode = (typeof ORGANISATION_VIEW_MODES)[number];

export const DEFAULT_ORGANISATION_VIEW_MODE: OrganisationViewMode = "list";

type GetOrganisationViewModeUrlArgs = {
  pathname: string | null;
  searchParamsString: string;
  value: OrganisationViewMode;
};

export function isOrganisationViewMode(value: string | undefined): value is OrganisationViewMode {
  return ORGANISATION_VIEW_MODES.includes(value as OrganisationViewMode);
}

export function getOrganisationViewModeUrl({
  pathname,
  searchParamsString,
  value,
}: GetOrganisationViewModeUrlArgs) {
  const params = new URLSearchParams(searchParamsString);
  const nextPathname = pathname ?? "/";

  if (value === DEFAULT_ORGANISATION_VIEW_MODE) {
    params.delete(ORGANISATION_VIEW_MODE_PARAM);
  } else {
    params.set(ORGANISATION_VIEW_MODE_PARAM, value);
  }

  const query = params.toString();

  return query ? `${nextPathname}?${query}` : nextPathname;
}
