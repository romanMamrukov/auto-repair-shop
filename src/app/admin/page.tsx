'use client';
import {useEffect,useState} from 'react';
import {getVehicles,getParts,getLeads,resetDemo} from '@/lib/store';
import {Vehicle,Part,Lead} from '@/lib/types';
import {useI18n} from '@/components/LanguageProvider';
import {getAdminMessages} from '@/lib/admin-i18n';
export default function Dashboard(){const[v,setV]=useState<Vehicle[]>([]);const[p,setP]=useState<Part[]>([]);const[l,setL]=useState<Lead[]>([]);const{locale}=useI18n();const t=getAdminMessages(locale);useEffect(()=>{setV(getVehicles());setP(getParts());setL(getLeads())},[]);return <><div className="label">{t.demoAdmin}</div><h1>{t.inventoryDashboard}</h1><p>{t.demoNotice}</p><div className="grid-cards"><div className="metric"><span className="label">{t.vehicles}</span><strong>{v.length}</strong></div><div className="metric"><span className="label">{t.parts}</span><strong>{p.length}</strong></div>{(['Available','Reserved','Sold','Draft'] as const).map(s=><div className="metric" key={s}><span className="label">{{Available:t.available,Reserved:t.reserved,Sold:t.sold,Draft:t.draft}[s]}</span><strong>{v.filter(x=>x.status===s).length+p.filter(x=>x.status===s).length}</strong></div>)}<div className="metric"><span className="label">{t.leads}</span><strong>{l.length}</strong></div></div><button className="btn secondary" style={{marginTop:24}} onClick={resetDemo}>{t.reset}</button></>}
