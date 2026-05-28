import type { FieldValues, UseFormReturn } from "react-hook-form";

import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/shared/ui/form";
import { Input } from "@/shared/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/ui/select";

import type { ConfigurableFormField } from "./types";

type ConfigurableFormFieldViewProps<TValues extends FieldValues> = {
  field: ConfigurableFormField<TValues>;
  form: UseFormReturn<TValues>;
};

export function ConfigurableFormFieldView<TValues extends FieldValues>({
  field,
  form,
}: ConfigurableFormFieldViewProps<TValues>) {
  if (field.type === "custom") {
    return field.render(form);
  }

  if (field.type === "select") {
    return <ConfigurableSelectField field={field} form={form} />;
  }

  return <ConfigurableTextField field={field} form={form} />;
}

function ConfigurableSelectField<TValues extends FieldValues>({
  field,
  form,
}: ConfigurableFormFieldViewProps<TValues>) {
  if (field.type !== "select") {
    return null;
  }

  return (
    <FormField
      control={form.control}
      name={field.name}
      render={({ field: formField }) => (
        <FormItem>
          <FormLabel>{field.label}</FormLabel>
          <Select onValueChange={formField.onChange} value={String(formField.value ?? "")}>
            <FormControl>
              <SelectTrigger className="w-full">
                <SelectValue placeholder={field.placeholder} />
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              {field.options.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

function ConfigurableTextField<TValues extends FieldValues>({
  field,
  form,
}: ConfigurableFormFieldViewProps<TValues>) {
  if (field.type !== "text") {
    return null;
  }

  return (
    <FormField
      control={form.control}
      name={field.name}
      render={({ field: formField }) => (
        <FormItem>
          <FormLabel>{field.label}</FormLabel>
          <FormControl>
            <Input placeholder={field.placeholder} {...formField} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
