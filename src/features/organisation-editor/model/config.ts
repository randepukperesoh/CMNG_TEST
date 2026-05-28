export const ORGANISATION_EDITOR_FORM_COPY = {
  actions: {
    cancel: "Отмена",
    submit: "Сохранить",
  },
  fields: {
    activities: {
      label: "Виды деятельности",
      treeLabel: "Дерево деятельности",
    },
    building: {
      label: "Здание",
      placeholder: "Выберите здание",
    },
    name: {
      label: "Название",
      placeholder: "Название организации",
    },
    phones: {
      add: "Добавить",
      label: "Телефоны",
      placeholder: "+7 900 000-00-00",
      remove: "Удалить телефон",
    },
  },
} as const;

export const ORGANISATION_EDITOR_DIALOG_COPY = {
  create: {
    description: "Заполните данные новой организации.",
    title: "Создание организации",
  },
  edit: {
    description: "Измените данные организации и сохраните форму.",
    title: "Редактирование организации",
  },
} as const;

export const ORGANISATION_EDITOR_REFERENCE_COPY = {
  error: "Не удалось загрузить справочники формы",
  loading: "Загрузка справочников...",
} as const;

export const ORGANISATION_EDITOR_VALIDATION_COPY = {
  activities: "Выберите хотя бы один вид деятельности",
  building: "Выберите здание",
  name: "Введите название",
  phone: "Введите телефон",
} as const;
