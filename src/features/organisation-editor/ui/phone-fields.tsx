import { Plus, Trash2 } from "lucide-react";
import { useFieldArray, type Control } from "react-hook-form";

import { Button } from "@/shared/ui/button";
import { FormControl, FormField, FormItem, FormMessage } from "@/shared/ui/form";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";

import type { OrganisationEditorFormValues } from "../model/schema";

type PhoneFieldsProps = {
  control: Control<OrganisationEditorFormValues>;
  copy: {
    add: string;
    label: string;
    placeholder: string;
    remove: string;
  };
};

export function PhoneFields({ control, copy }: PhoneFieldsProps) {
  const { append, fields, remove } = useFieldArray({
    control,
    name: "phones",
  });

  return (
    <div className="grid gap-3">
      <div className="flex items-center justify-between gap-3">
        <Label>{copy.label}</Label>
        <Button onClick={() => append({ value: "" })} size="sm" type="button" variant="outline">
          <Plus aria-hidden="true" className="size-4" />
          {copy.add}
        </Button>
      </div>

      <div className="grid gap-2">
        {fields.map((field, index) => (
          <FormField
            control={control}
            key={field.id}
            name={`phones.${index}.value`}
            render={({ field: phoneField }) => (
              <FormItem>
                <div className="flex gap-2">
                  <FormControl>
                    <Input placeholder={copy.placeholder} {...phoneField} />
                  </FormControl>
                  <Button
                    aria-label={copy.remove}
                    disabled={fields.length === 1}
                    onClick={() => remove(index)}
                    size="icon"
                    type="button"
                    variant="outline"
                  >
                    <Trash2 aria-hidden="true" className="size-4" />
                  </Button>
                </div>
                <FormMessage />
              </FormItem>
            )}
          />
        ))}
      </div>
    </div>
  );
}
