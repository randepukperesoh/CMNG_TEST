import { Label } from "@/shared/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/ui/select";

import type { FilterOption } from "../model/config";

type FilterSelectProps = {
  id: string;
  label: string;
  onValueChange: (value: string) => void;
  options: readonly FilterOption[];
  placeholder: string;
  value: string;
};

export const FilterSelect = ({
  id,
  label,
  onValueChange,
  options,
  placeholder,
  value,
}: FilterSelectProps) => {
  return (
    <div className="grid min-w-0 gap-2">
      <Label htmlFor={id}>{label}</Label>
      <Select onValueChange={onValueChange} value={value}>
        <SelectTrigger className="w-full" id={id}>
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};
