'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { LanguageSwitcher, useI18n } from './LanguageProvider';
import {getAdminMessages} from '@/lib/admin-i18n';
function withBasePath(path:string){const base=process.env.NEXT_PUBLIC_BASE_PATH||'';return `${base}${path}`}
export default function AdminShell({children}:{children:React.ReactNode}){
 const pathname=usePathname()??''; const normalized=pathname.replace(/\/+$/,''); const isLogin=normalized.endsWith('/admin/login');
 const[state,setState]=useState<'checking'|'authenticated'|'unauthenticated'>('checking'); const {locale}=useI18n(); const t=getAdminMessages(locale);
 useEffect(()=>{if(isLogin){setState('unauthenticated');return}const yes=sessionStorage.getItem('dar_demo_auth')==='1';if(yes){setState('authenticated');return}setState('unauthenticated');window.location.replace(withBasePath('/admin/login/'))},[isLogin]);
 if(isLogin)return <>{children}</>; if(state==='checking')return <main className="shell section"><p>{t.loading}</p></main>; if(state==='unauthenticated')return <main className="shell section"><p>Redirecting to login…</p></main>;
 return <div className="admin-shell"><aside className="sidebar"><h2>{t.adminTitle}</h2><div className="admin-language"><span>{t.language}</span><LanguageSwitcher/></div><Link href="/admin/">{t.dashboard}</Link><Link href="/admin/cars/">{t.vehicles}</Link><Link href="/admin/cars/new/">+ {t.addVehicle}</Link><Link href="/admin/parts/">{t.parts}</Link><Link href="/admin/parts/new/">+ {t.addPart}</Link><Link href="/admin/leads/">{t.leads}</Link><Link href="/">{t.publicSite}</Link><button type="button" onClick={()=>{sessionStorage.removeItem('dar_demo_auth');window.location.replace(withBasePath('/admin/login/'))}} className="sidebar-button">{t.logout}</button></aside><main className="admin-main">{children}</main></div>
}
