import { PAGINATION_PAGE_PARAM } from "@/shared/config/search-params";

export type PaginationState = {
  currentPage: number;
  endIndex: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  itemCount: number;
  pageSize: number;
  startIndex: number;
  totalPages: number;
};

type PaginationStateArgs = {
  itemCount: number;
  page: number;
  pageSize: number;
};

type PaginationUrlArgs = {
  page: number;
  pathname: string | null;
  searchParamsString: string;
};

type SearchParams = Record<string, string | string[] | undefined>;

const FIRST_PAGE = 1;

export function parsePageParam(searchParams: SearchParams) {
  const value = searchParams[PAGINATION_PAGE_PARAM];
  const stringValue = Array.isArray(value) ? value[0] : value;
  const page = Number(stringValue);

  return Number.isInteger(page) && page >= FIRST_PAGE ? page : FIRST_PAGE;
}

export function getPaginationState({
  itemCount,
  page,
  pageSize,
}: PaginationStateArgs): PaginationState {
  const totalPages = Math.max(Math.ceil(itemCount / pageSize), FIRST_PAGE);
  const currentPage = Math.min(Math.max(page, FIRST_PAGE), totalPages);
  const startIndex = (currentPage - FIRST_PAGE) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, itemCount);

  return {
    currentPage,
    endIndex,
    hasNextPage: currentPage < totalPages,
    hasPreviousPage: currentPage > FIRST_PAGE,
    itemCount,
    pageSize,
    startIndex,
    totalPages,
  };
}

export function getPaginationUrl({ page, pathname, searchParamsString }: PaginationUrlArgs) {
  const params = new URLSearchParams(searchParamsString);
  const nextPathname = pathname ?? "/";

  if (page <= FIRST_PAGE) {
    params.delete(PAGINATION_PAGE_PARAM);
  } else {
    params.set(PAGINATION_PAGE_PARAM, String(page));
  }

  const query = params.toString();

  return query ? `${nextPathname}?${query}` : nextPathname;
}
