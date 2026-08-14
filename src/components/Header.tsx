'use client';
import Link from 'next/link';
import Brand from './Brand';
import { LanguageSwitcher, useI18n } from './LanguageProvider';
import { getPartsMessages } from '@/lib/parts-i18n';

export default function Header() {
  const { t, locale } = useI18n();
  const pt = getPartsMessages(locale);
  return (
    <header className="site-header">
      <div className="shell nav">
        <Link href="/" aria-label="Motorbase home"><Brand compact /></Link>
        <nav className="main-nav">
          <Link href="/cars">{t.navCars}</Link>
          <Link href="/parts">{pt.nav}</Link>
          <Link href="/#service">{t.navService}</Link>
          <Link href="/#contact">{t.navContact}</Link>
          <LanguageSwitcher />
          <Link href="/admin" className="admin-link">{t.admin}</Link>
        </nav>
      </div>
    </header>
  );
}
