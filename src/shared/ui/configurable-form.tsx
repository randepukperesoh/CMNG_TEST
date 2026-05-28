"use client";

import type { FieldValues, SubmitHandler, UseFormReturn } from "react-hook-form";

import { Form } from "@/shared/ui/form";

import { ConfigurableFormFieldView } from "./configurable-form/field-view";
import { ConfigurableFormActions } from "./configurable-form/form-actions";
import { getFieldKey } from "./configurable-form/helpers";
import type { ConfigurableFormConfig } from "./configurable-form/types";

export type {
  ConfigurableFormConfig,
  ConfigurableFormField,
  ConfigurableFormOption,
} from "./configurable-form/types";

type ConfigurableFormProps<TValues extends FieldValues> = {
  config: ConfigurableFormConfig<TValues>;
  form: UseFormReturn<TValues>;
  onSubmit: SubmitHandler<TValues>;
};

export function ConfigurableForm<TValues extends FieldValues>({
  config,
  form,
  onSubmit,
}: ConfigurableFormProps<TValues>) {
  return (
    <Form {...form}>
      <form className="grid gap-4" id={config.formId} onSubmit={form.handleSubmit(onSubmit)}>
        {config.fields.map((field) => (
          <ConfigurableFormFieldView field={field} form={form} key={getFieldKey(field)} />
        ))}

        <ConfigurableFormActions actions={config.actions} form={form} />
      </form>
    </Form>
  );
}
