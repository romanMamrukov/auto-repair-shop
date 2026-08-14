'use client';
import Link from 'next/link';
import Header from '@/components/Header';
import PublicCars from '@/components/PublicCars';
import Brand from '@/components/Brand';
import { useI18n } from '@/components/LanguageProvider';
import { publicAsset } from '@/lib/paths';

const PHONE_DISPLAY = '+371 20 000 000';
const PHONE_HREF = 'tel:+37120000000';
const FB_URL = '#';
const MAP_URL = '#';

export default function Home() {
  const { t } = useI18n();
  return <>
    <Header />
    <main>
      <section className="hero dar-hero">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <div className="label light-label">Modern automotive inventory</div>
            <h1>{t.heroTitle1}<br/><span>{t.heroTitle2}</span></h1>
            <p className="hero-lead">{t.heroText}</p>
            <div className="hero-actions">
              <Link className="btn brand-btn" href="/cars">{t.viewCars}</Link>
              <Link className="btn ghost-btn" href="/parts">Parts inventory</Link>
            </div>
            <div className="hero-trust-row"><span>LV / RU / EN</span><span>Vehicles + parts</span><span>Self-service admin</span></div>
          </div>
          <div className="hero-brand-card">
            <div className="brand-card-top"><Brand /></div>
            <div className="showcase-window">
              <img src={publicAsset('/cars/car1.svg')} alt="Demo vehicle" />
              <div className="showcase-overlay"><span>Available</span><strong>€12,900</strong></div>
            </div>
            <div className="showcase-stats"><div><small>Inventory</small><strong>12</strong></div><div><small>Reserved</small><strong>2</strong></div><div><small>Sold</small><strong>38</strong></div></div>
          </div>
        </div>
      </section>

      <section className="section shell inventory-section">
        <div className="section-heading"><div><div className="label">{t.currentInventory}</div><h2>{t.carsForSale}</h2></div><span className="demo-chip">Reusable demo</span></div>
        <PublicCars limit={3}/>
        <div className="section-action"><Link className="text-link" href="/cars">{t.allCars} →</Link></div>
      </section>

      <section id="service" className="section service-band">
        <div className="shell">
          <div className="label light-label">Built for automotive businesses</div>
          <div className="service-intro"><h2>{t.serviceTitle}</h2><p>{t.serviceIntro}</p></div>
          <div className="service-grid">
            <article><span>01</span><h3>{t.repair}</h3><p>{t.repairText}</p></article>
            <article><span>02</span><h3>{t.towing}</h3><p>{t.towingText}</p></article>
            <article><span>03</span><h3>{t.rentalSales}</h3><p>{t.rentalSalesText}</p></article>
          </div>
        </div>
      </section>

      <section className="section shell why-section">
        <div className="label">Simple by design</div><h2>{t.whyTitle}</h2>
        <div className="reason-list"><div>01 <strong>{t.why1}</strong></div><div>02 <strong>{t.why2}</strong></div><div>03 <strong>{t.why3}</strong></div></div>
      </section>

      <section id="contact" className="section contact-section">
        <div className="shell contact-grid">
          <div>
            <div className="label light-label">White-label business profile</div>
            <h2>Motorbase Demo</h2>
            <p className="contact-address">Your business address</p>
            <p>Replace this profile with the next client&apos;s real business data without changing the platform.</p>
            <p><strong>{t.phone}:</strong> <a href={PHONE_HREF}>{PHONE_DISPLAY}</a></p>
            <div className="contact-actions"><a className="btn brand-btn" href={PHONE_HREF}>{t.call}</a><a className="btn ghost-btn" href={FB_URL}>{t.facebook}</a><a className="btn ghost-btn" href={MAP_URL}>{t.directions}</a></div>
          </div>
          <div className="location-image generic-showcase"><img src={publicAsset('/cars/car2.svg')} alt="Automotive inventory demo"/><div className="generic-showcase-copy"><span>READY TO REBRAND</span><strong>One platform.<br/>Different automotive businesses.</strong></div></div>
        </div>
      </section>
    </main>
  </>;
}
