import { MapPin, Phone } from "lucide-react";

import type { Organisation } from "@/entities/organisation/model/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";

import { DETAILS_LABELS } from "./details-labels";

type DetailsSummaryProps = {
  organisation: Organisation;
};

export function DetailsSummary({ organisation }: DetailsSummaryProps) {
  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,32%)]">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Phone aria-hidden="true" className="size-5" />
            {DETAILS_LABELS.phones}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {organisation.phones.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {organisation.phones.map(({ phone_number }) => (
                <a
                  className="text-primary hover:underline"
                  href={`tel:${phone_number}`}
                  key={`phone_${phone_number}`}
                >
                  {phone_number}
                </a>
              ))}
            </div>
          ) : (
            <span className="text-muted-foreground text-sm">{DETAILS_LABELS.noPhones}</span>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin aria-hidden="true" className="size-5" />
            {DETAILS_LABELS.address}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {organisation.building?.address ? (
            <p>{organisation.building.address}</p>
          ) : (
            <span className="text-muted-foreground text-sm">{DETAILS_LABELS.noAddress}</span>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
