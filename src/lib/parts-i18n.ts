import {Locale} from './i18n';
const m={
lv:{nav:'Detaļas',title:'Auto detaļas',subtitle:'Pieejamās detaļas un komponentes',allCategories:'Visas kategorijas',allMakes:'Visas markas',details:'Skatīt detaļu',condition:'Stāvoklis',compatibility:'Savietojamība',partNumber:'Detaļas numurs',oem:'OEM',donor:'Donora auto',years:'Gadi',quantity:'Daudzums',notes:'Savietojamības piezīmes',notFound:'Detaļa nav atrasta'},
ru:{nav:'Детали',title:'Автодетали',subtitle:'Доступные детали и компоненты',allCategories:'Все категории',allMakes:'Все марки',details:'Открыть деталь',condition:'Состояние',compatibility:'Совместимость',partNumber:'Номер детали',oem:'OEM',donor:'Автомобиль-донор',years:'Годы',quantity:'Количество',notes:'Примечание по совместимости',notFound:'Деталь не найдена'},
en:{nav:'Parts',title:'Vehicle parts',subtitle:'Available parts and components',allCategories:'All categories',allMakes:'All makes',details:'View part',condition:'Condition',compatibility:'Compatibility',partNumber:'Part number',oem:'OEM',donor:'Donor vehicle',years:'Years',quantity:'Quantity',notes:'Compatibility notes',notFound:'Part not found'}
} as const;
export function getPartsMessages(locale:Locale){return m[locale]}
