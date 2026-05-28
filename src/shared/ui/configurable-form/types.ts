import type { ReactNode } from "react";
import type { FieldPath, FieldValues, UseFormReturn } from "react-hook-form";

export type ConfigurableFormOption = {
  label: string;
  value: string;
};

export type ConfigurableFormField<TValues extends FieldValues> =
  | {
      label: string;
      name: FieldPath<TValues>;
      placeholder?: string;
      type: "text";
    }
  | {
      label: string;
      name: FieldPath<TValues>;
      options: readonly ConfigurableFormOption[];
      placeholder?: string;
      type: "select";
    }
  | {
      id: string;
      render: (form: UseFormReturn<TValues>) => ReactNode;
      type: "custom";
    };

export type ConfigurableFormConfig<TValues extends FieldValues> = {
  actions: {
    cancelLabel: string;
    isSubmitDisabled?: (form: UseFormReturn<TValues>) => boolean;
    onCancel: () => void;
    submitLabel: string;
  };
  fields: readonly ConfigurableFormField<TValues>[];
  formId: string;
};
