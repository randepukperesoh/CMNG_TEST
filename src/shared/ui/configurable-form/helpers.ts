import type { FieldValues } from "react-hook-form";

import type { ConfigurableFormField } from "./types";

export function getFieldKey<TValues extends FieldValues>(field: ConfigurableFormField<TValues>) {
  return field.type === "custom" ? field.id : field.name;
}
