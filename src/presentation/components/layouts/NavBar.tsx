'use client';

import { useEffect, useRef, useState } from 'react';
import { Link, usePathname } from '@/i18n/navigation';
import BrandMark from './BrandMark';
import LanguageSwitcher from './LanguageSwitcher';
import ToneToggle from '../demos/modern-art/ToneToggle';

/** 有暗／亮切換的頁面（目前只有展覽館；網站其他頁面沒有暗色版） */
const TONE_PATHS = new Set(['/demos/modern-art']);

export default function NavBar() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setVisible(isHome ? y < lastY.current || y < 60 : true);
      setScrolled(y > 60);
      lastY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        visible ? 'translate-y-0' : '-translate-y-full'
      } ${scrolled ? 'bg-background/80 backdrop-blur-md border-b border-border/40' : ''}`}
    >
      <nav className="mx-auto flex h-8 max-w-7xl items-center justify-between px-6">
        <Link href="/" aria-label="Marsen">
          <BrandMark />
        </Link>
        <div className="flex items-center gap-3">
          {TONE_PATHS.has(pathname) && <ToneToggle />}
          <LanguageSwitcher />
        </div>
      </nav>
    </header>
  );
}
