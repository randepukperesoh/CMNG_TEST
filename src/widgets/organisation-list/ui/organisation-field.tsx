import type { ReactNode } from "react";

import { cn } from "@/shared/lib/utils";

type OrganisationFieldProps = {
  children: ReactNode;
  className?: string;
  icon: ReactNode;
  label: string;
};

export const OrganisationField = ({ children, className, icon, label }: OrganisationFieldProps) => {
  return (
    <div className={cn("grid gap-1 text-sm", className)}>
      <div className="text-muted-foreground flex items-center gap-2">
        {icon}
        <span>{label}</span>
      </div>
      <div className="pl-6">{children}</div>
    </div>
  );
};
