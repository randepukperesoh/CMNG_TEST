import { Card, CardContent } from "@/shared/ui/card";

type DetailsStatusProps = {
  children: string;
};

export function DetailsStatus({ children }: DetailsStatusProps) {
  return (
    <main className="flex min-h-[calc(100vh-4rem)] w-full px-4 py-8 sm:px-6 lg:px-8">
      <Card className="w-full">
        <CardContent className="text-muted-foreground py-8 text-center text-sm">
          {children}
        </CardContent>
      </Card>
    </main>
  );
}
