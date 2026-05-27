export const ALL_FILTER_VALUE = "all";

const FILTER_MODE_VALUES = ["all", "name", "activity", "building"] as const;

export type OrganisationFilterMode = (typeof FILTER_MODE_VALUES)[number];

export type FilterOption<TValue extends string = string> = {
  label: string;
  queryValue?: string;
  value: TValue;
};

type FilterSelectConfig<TValue extends string = string> = {
  label: string;
  options: readonly FilterOption<TValue>[];
  placeholder: string;
};

type FiltersConfig = {
  input: {
    label: string;
    placeholders: Record<"activity" | "default" | "name", string>;
  };
  resetLabel: string;
  selects: {
    activity: FilterSelectConfig;
    building: FilterSelectConfig;
    searchType: FilterSelectConfig<OrganisationFilterMode>;
  };
  title: string;
};

export const FILTERS_CONFIG: FiltersConfig = {
  input: {
    label: "Поиск",
    placeholders: {
      activity: "Название активности...",
      default: "Название организации...",
      name: "Название организации...",
    },
  },
  resetLabel: "Сбросить",
  selects: {
    activity: {
      label: "Активность",
      options: [
        { label: "Любая", value: ALL_FILTER_VALUE },
        { label: "Еда", queryValue: "Еда", value: "food" },
        { label: "Мясная продукция", queryValue: "Мясная продукция", value: "meat" },
        { label: "Автомобили", queryValue: "Автомобили", value: "cars" },
      ],
      placeholder: "Выберите активность",
    },
    building: {
      label: "Здание",
      options: [
        { label: "Любое", value: ALL_FILTER_VALUE },
        { label: "Здание 1", value: "1" },
        { label: "Здание 2", value: "2" },
        { label: "Здание 3", value: "3" },
      ],
      placeholder: "Выберите здание",
    },
    searchType: {
      label: "Тип поиска",
      options: [
        { label: "Все организации", value: ALL_FILTER_VALUE },
        { label: "По названию", value: "name" },
        { label: "По активности", value: "activity" },
        { label: "По зданию", value: "building" },
      ],
      placeholder: "Выберите тип",
    },
  },
  title: "Фильтры",
};

export function isOrganisationFilterMode(value: string | null): value is OrganisationFilterMode {
  return FILTER_MODE_VALUES.includes(value as OrganisationFilterMode);
}
