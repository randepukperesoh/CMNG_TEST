import { Skeleton } from "@/shared/ui/skeleton";

export function OrganisationEditorFormSkeleton() {
  return (
    <div className="grid min-h-[28rem] gap-4" aria-hidden="true">
      <div className="grid gap-2">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-10 w-full" />
      </div>

      <div className="grid gap-3">
        <div className="flex items-center justify-between gap-3">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-9 w-28" />
        </div>
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
      </div>

      <div className="grid gap-2">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-10 w-full" />
      </div>

      <div className="grid gap-2">
        <Skeleton className="h-4 w-36" />
        <div className="grid gap-3 rounded-md border p-4">
          <div className="flex items-center gap-3">
            <Skeleton className="size-8" />
            <Skeleton className="h-4 w-40" />
          </div>
          <div className="grid gap-3 pl-5">
            <Skeleton className="h-5 w-48" />
            <Skeleton className="h-5 w-56" />
            <Skeleton className="h-5 w-44" />
          </div>
        </div>
      </div>

      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <Skeleton className="h-10 w-full sm:w-24" />
        <Skeleton className="h-10 w-full sm:w-28" />
      </div>
    </div>
  );
}
