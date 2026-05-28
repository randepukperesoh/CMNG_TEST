import { Tags } from "lucide-react";
import type { Control } from "react-hook-form";

import { Checkbox } from "@/shared/ui/checkbox";
import { FormField, FormItem, FormLabel, FormMessage } from "@/shared/ui/form";

import type { EditorOption } from "../model/options";
import type { OrganisationEditorFormValues } from "../model/schema";

const ACTIVITY_LEVEL_PADDING = {
  1: "pl-0",
  2: "pl-5",
  3: "pl-10",
} as const;

type ActivityTreeFieldProps = {
  control: Control<OrganisationEditorFormValues>;
  copy: {
    label: string;
    treeLabel: string;
  };
  options: EditorOption[];
};

export function ActivityTreeField({ control, copy, options }: ActivityTreeFieldProps) {
  return (
    <FormField
      control={control}
      name="activityIds"
      render={({ field }) => (
        <FormItem>
          <FormLabel>{copy.label}</FormLabel>
          <div className="rounded-md border p-4">
            <div className="grid gap-4">
              <div className="flex items-center gap-3">
                <span className="bg-primary/10 text-primary flex size-8 items-center justify-center rounded-md">
                  <Tags aria-hidden="true" className="size-4" />
                </span>
                <strong className="text-sm">{copy.treeLabel}</strong>
              </div>

              <div className="border-border ml-4 grid gap-3 border-l pl-5">
                {options.map((option) => {
                  const checked = field.value.includes(option.value);
                  const level = getActivityOptionLevel(option.level);

                  return (
                    <label
                      className={`relative flex items-center gap-3 text-sm ${ACTIVITY_LEVEL_PADDING[level]}`}
                      key={option.value}
                    >
                      <span className="bg-border absolute top-1/2 -left-5 h-px w-4" />
                      <Checkbox
                        checked={checked}
                        onCheckedChange={(value) => {
                          const nextValue =
                            value === true
                              ? [...field.value, option.value]
                              : field.value.filter((item) => item !== option.value);

                          field.onChange(nextValue);
                        }}
                      />
                      {option.label}
                    </label>
                  );
                })}
              </div>
            </div>
          </div>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

function getActivityOptionLevel(level: number | undefined): keyof typeof ACTIVITY_LEVEL_PADDING {
  if (level === 2 || level === 3) {
    return level;
  }

  return 1;
}
