import type { FieldValues, UseFormReturn } from "react-hook-form";

import { Button } from "@/shared/ui/button";

import type { ConfigurableFormConfig } from "./types";

type ConfigurableFormActionsProps<TValues extends FieldValues> = {
  actions: ConfigurableFormConfig<TValues>["actions"];
  form: UseFormReturn<TValues>;
};

export function ConfigurableFormActions<TValues extends FieldValues>({
  actions,
  form,
}: ConfigurableFormActionsProps<TValues>) {
  return (
    <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
      <Button onClick={actions.onCancel} type="button" variant="outline">
        {actions.cancelLabel}
      </Button>
      <Button disabled={actions.isSubmitDisabled?.(form)} type="submit">
        {actions.submitLabel}
      </Button>
    </div>
  );
}
