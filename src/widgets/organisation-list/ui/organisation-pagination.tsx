"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

import { getPaginationUrl, type PaginationState } from "@/shared/lib/pagination";
import { Button } from "@/shared/ui/button";

type OrganisationPaginationProps = {
  pagination: PaginationState;
};

type PaginationButtonProps = {
  "aria-label": string;
  children: ReactNode;
  disabled?: boolean;
  href: string;
  isActive?: boolean;
};

const PAGINATION_LABELS = {
  next: "Следующая страница",
  previous: "Предыдущая страница",
  root: "Пагинация организаций",
} as const;

export function OrganisationPagination({ pagination }: OrganisationPaginationProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const searchParamsString = searchParams.toString();
  const visiblePages = getVisiblePages(pagination.currentPage, pagination.totalPages);

  if (pagination.totalPages <= 1) {
    return null;
  }

  return (
    <nav
      aria-label={PAGINATION_LABELS.root}
      className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
    >
      <p className="text-muted-foreground text-sm">
        {pagination.startIndex + 1}-{pagination.endIndex} из {pagination.itemCount}
      </p>

      <div className="flex items-center gap-2">
        <PaginationButton
          aria-label={PAGINATION_LABELS.previous}
          disabled={!pagination.hasPreviousPage}
          href={getPageUrl({
            page: pagination.currentPage - 1,
            pathname,
            searchParamsString,
          })}
        >
          <ChevronLeft aria-hidden="true" className="size-4" />
        </PaginationButton>

        {visiblePages.map((page, index) => {
          const previousPage = visiblePages[index - 1];
          const hasGap = previousPage !== undefined && page - previousPage > 1;

          return (
            <span className="flex items-center gap-2" key={page}>
              {hasGap && <span className="text-muted-foreground px-1 text-sm">...</span>}
              <PaginationButton
                aria-label={`Страница ${page}`}
                href={getPageUrl({
                  page,
                  pathname,
                  searchParamsString,
                })}
                isActive={page === pagination.currentPage}
              >
                {page}
              </PaginationButton>
            </span>
          );
        })}

        <PaginationButton
          aria-label={PAGINATION_LABELS.next}
          disabled={!pagination.hasNextPage}
          href={getPageUrl({
            page: pagination.currentPage + 1,
            pathname,
            searchParamsString,
          })}
        >
          <ChevronRight aria-hidden="true" className="size-4" />
        </PaginationButton>
      </div>
    </nav>
  );
}

function PaginationButton({
  "aria-label": ariaLabel,
  children,
  disabled,
  href,
  isActive,
}: PaginationButtonProps) {
  if (disabled) {
    return (
      <Button aria-label={ariaLabel} disabled size="sm" type="button" variant="outline">
        {children}
      </Button>
    );
  }

  return (
    <Button asChild size="sm" variant={isActive ? "default" : "outline"}>
      <Link aria-current={isActive ? "page" : undefined} aria-label={ariaLabel} href={href}>
        {children}
      </Link>
    </Button>
  );
}

function getVisiblePages(currentPage: number, totalPages: number) {
  const pages = new Set([1, currentPage - 1, currentPage, currentPage + 1, totalPages]);

  return Array.from(pages)
    .filter((page) => page >= 1 && page <= totalPages)
    .sort((left, right) => left - right);
}

function getPageUrl({
  page,
  pathname,
  searchParamsString,
}: {
  page: number;
  pathname: string | null;
  searchParamsString: string;
}) {
  return getPaginationUrl({
    page,
    pathname,
    searchParamsString,
  });
}
