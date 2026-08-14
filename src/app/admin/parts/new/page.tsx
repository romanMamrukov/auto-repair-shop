'use client';
import PartForm from '@/components/PartForm';import {useI18n} from '@/components/LanguageProvider';import {getAdminMessages} from '@/lib/admin-i18n';
export default function NewPart(){const{locale}=useI18n();const t=getAdminMessages(locale);return <><div className="label">{t.inventory}</div><h1>{t.addPart}</h1><p>{t.compatibility}: {t.category} → {t.subcategory} → {t.compatibleMakes} / {t.compatibleModels}</p><PartForm/></>}
