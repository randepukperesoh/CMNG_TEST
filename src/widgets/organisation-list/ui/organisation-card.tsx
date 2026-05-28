"use client";

import Link from "next/link";
import { Building2, Edit, MapPin, Phone, Tags } from "lucide-react";

import type { Organisation } from "@/entities/organisation/model/types";
import { OrganisationEditorDialog } from "@/features/organisation-editor";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/ui/card";

import { OrganisationField } from "./organisation-field";

const CARD_LABELS = {
  activities: "Активности",
  address: "Адрес",
  edit: "Редактировать",
  more: "Подробнее",
  noActivities: "Активности не указаны",
  noAddress: "Адрес не указан",
  noPhones: "Контакты не указаны",
  organisation: "Организация",
  phones: "Контакты",
} as const;

type OrganisationCardProps = {
  organisation: Organisation;
};

export const OrganisationCard = ({ organisation }: OrganisationCardProps) => {
  const { activities, building, id, name, phones } = organisation;

  return (
    <Card className="hover:border-primary/40 w-full transition-colors">
      <CardHeader>
        <CardTitle>
          <Link className="hover:text-primary transition-colors" href={`/organisations/${id}`}>
            {name}
          </Link>
        </CardTitle>
        <CardDescription className="flex items-center gap-2">
          <Building2 aria-hidden="true" className="size-4" />
          {CARD_LABELS.organisation}
        </CardDescription>
      </CardHeader>

      <CardContent className="grid gap-4">
        <OrganisationField
          icon={<Phone aria-hidden="true" className="size-4" />}
          label={CARD_LABELS.phones}
        >
          {phones.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {phones.map(({ phone_number }) => (
                <a
                  className="text-primary hover:underline"
                  href={`tel:${phone_number}`}
                  key={`tel_${phone_number}`}
                >
                  {phone_number}
                </a>
              ))}
            </div>
          ) : (
            <span className="text-muted-foreground">{CARD_LABELS.noPhones}</span>
          )}
        </OrganisationField>

        <OrganisationField
          icon={<MapPin aria-hidden="true" className="size-4" />}
          label={CARD_LABELS.address}
        >
          {building?.address ? (
            building.address
          ) : (
            <span className="text-muted-foreground">{CARD_LABELS.noAddress}</span>
          )}
        </OrganisationField>

        <OrganisationField
          icon={<Tags aria-hidden="true" className="size-4" />}
          label={CARD_LABELS.activities}
        >
          {activities.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {activities.map((activity) => (
                <Badge key={activity.id} variant="secondary">
                  {activity.name}
                </Badge>
              ))}
            </div>
          ) : (
            <span className="text-muted-foreground">{CARD_LABELS.noActivities}</span>
          )}
        </OrganisationField>

        <div className="flex flex-wrap justify-end gap-2">
          <OrganisationEditorDialog mode="edit" organisation={organisation}>
            {({ open }) => (
              <Button onClick={open} size="sm" type="button" variant="outline">
                <Edit aria-hidden="true" className="size-4" />
                {CARD_LABELS.edit}
              </Button>
            )}
          </OrganisationEditorDialog>
          <Button asChild size="sm" variant="outline">
            <Link href={`/organisations/${id}`}>{CARD_LABELS.more}</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
