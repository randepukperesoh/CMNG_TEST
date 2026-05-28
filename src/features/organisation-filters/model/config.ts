export const ALL_FILTER_VALUE = "all";

export type FilterOption<TValue extends string = string> = {
  label: string;
  level?: number;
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
    placeholder: string;
  };
  resetLabel: string;
  selects: {
    activity: FilterSelectConfig;
    building: FilterSelectConfig;
  };
  title: string;
};

export const FILTERS_CONFIG: FiltersConfig = {
  input: {
    label: "Поиск",
    placeholder: "Название организации...",
  },
  resetLabel: "Сбросить",
  selects: {
    activity: {
      label: "Активность",
      options: [{ label: "Любая", value: ALL_FILTER_VALUE }],
      placeholder: "Выберите активность",
    },
    building: {
      label: "Здание",
      options: [{ label: "Любое", value: ALL_FILTER_VALUE }],
      placeholder: "Выберите здание",
    },
  },
  title: "Фильтры",
};
