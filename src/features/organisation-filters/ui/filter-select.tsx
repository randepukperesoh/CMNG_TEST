import { Label } from "@/shared/ui/label";
import { cn } from "@/shared/lib/utils";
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

const OPTION_LEVEL_PADDING = {
  1: "pl-2",
  2: "pl-6",
  3: "pl-10",
} as const;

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
            <SelectItem
              className={cn(OPTION_LEVEL_PADDING[getOptionLevel(option.level)])}
              key={option.value}
              value={option.value}
            >
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};

function getOptionLevel(level: number | undefined): keyof typeof OPTION_LEVEL_PADDING {
  if (level === 2 || level === 3) {
    return level;
  }

  return 1;
}
