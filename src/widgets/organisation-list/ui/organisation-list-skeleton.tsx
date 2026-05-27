import { Card, CardContent, CardHeader } from "@/shared/ui/card";
import { Skeleton } from "@/shared/ui/skeleton";

const SKELETON_CARDS_COUNT = 3;
const SKELETON_FIELDS_COUNT = 3;

export const OrganisationListSkeleton = () => {
  return (
    <div aria-label="Загружаем организации" className="flex w-full flex-col gap-4" role="status">
      {Array.from({ length: SKELETON_CARDS_COUNT }, (_, cardIndex) => (
        <Card className="w-full" key={cardIndex}>
          <CardHeader>
            <Skeleton className="h-5 w-2/5 max-w-80" />
            <div className="flex items-center gap-2">
              <Skeleton className="size-4 rounded-full" />
              <Skeleton className="h-4 w-28" />
            </div>
          </CardHeader>

          <CardContent className="grid gap-4">
            {Array.from({ length: SKELETON_FIELDS_COUNT }, (_, fieldIndex) => (
              <div className="grid gap-2" key={fieldIndex}>
                <div className="flex items-center gap-2">
                  <Skeleton className="size-4 rounded-full" />
                  <Skeleton className="h-4 w-24" />
                </div>
                <Skeleton className="ml-6 h-4 w-3/4 max-w-xl" />
              </div>
            ))}
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
