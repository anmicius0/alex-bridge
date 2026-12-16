'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { useAccountUser, useIsAdmin } from '@hooks/useAccountUser';

const links = [
  { name: 'Startseite', path: '/' },
  { name: 'Kurse', path: '/kurse' },
  { name: 'Reisen', path: '/holiday' },
  { name: 'Unterlagen', path: '/file' },
  { name: 'Blog', path: '/blog' },
  { name: 'Quiz', path: '/quiz' },
];

const courses = [
  {
    name: 'Bridge-Blitzseminare 2027',
    path: '/kurse/blitzseminare',
    description: 'Dienstags, 30 Minuten, ein Thema — online',
  },
  {
    name: 'Tipps für die Wettbewerbsreizung',
    path: '/kurse/wettbewerbsreizung',
    description: 'Montags online: richtig entscheiden im Wettbewerb',
  },
  {
    name: 'Special Topics',
    path: '/kurse/special-topics',
    description: 'Samstags online: Themen für ambitionierte Spieler',
  },
];

export function Header() {
  const pathname = usePathname();
  const { user } = useAccountUser();
  const isAdmin = useIsAdmin(user?.id);
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const navLinks = isAdmin
    ? [...links, { name: 'Verwaltung', path: '/admin' }]
    : links;
  const isOpen = openPathname === pathname;
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const isActive = (path: string) =>
    path === '/'
      ? pathname === '/'
      : pathname === path || pathname?.startsWith(`${path}/`) === true;

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenPathname(null);
        toggleRef.current?.focus();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !headerRef.current?.contains(event.target)
      ) {
        setOpenPathname(null);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [isOpen]);

  return (
    <header className="app-nav-header" ref={headerRef}>
      <div className="app-nav-header__bar">
        <div className="govuk-width-container app-nav-header__inner">
          <div className="app-nav-header__logo">
            <Link href="/" className="app-nav-header__logo-link">
              <svg
                className="app-nav-header__logo-mark"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 32 32"
                focusable="false"
                aria-hidden="true"
              >
                <path
                  fill="currentColor"
                  d="M16 2C12 8 3 13 3 19.5 3 23.6 6.2 26.5 9.8 26.5c2.2 0 4.1-1 5.2-2.5-.3 2.6-1.4 4.6-3.5 6h9c-2.1-1.4-3.2-3.4-3.5-6 1.1 1.5 3 2.5 5.2 2.5 3.6 0 6.8-2.9 6.8-7C29 13 20 8 16 2Z"
                />
              </svg>
              <span className="app-nav-header__logo-text">
                Bridge mit Alexander
              </span>
            </Link>
          </div>
          <Link
            href={user ? '/konto' : '/konto/anmelden'}
            className="govuk-link app-nav-header__account"
          >
            {user ? 'Mein Konto' : 'Einloggen'}
          </Link>
          <button
            ref={toggleRef}
            className="app-nav-header__toggle"
            type="button"
            aria-controls="super-navigation-menu"
            aria-expanded={isOpen}
            onClick={() => setOpenPathname(isOpen ? null : pathname)}
          >
            <svg
              className="app-nav-header__chevron"
              viewBox="0 0 16 16"
              width="16"
              height="16"
              aria-hidden="true"
              focusable="false"
            >
              <path
                d="m3.5 5.5 4.5 4.5 4.5-4.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="square"
              />
            </svg>
            <span>Menü</span>
          </button>
        </div>
      </div>

      <nav
        id="super-navigation-menu"
        className="app-nav-header__drawer"
        aria-label="Hauptnavigation"
        hidden={!isOpen}
      >
        <div className="govuk-width-container">
          <p className="app-nav-header__drawer-account">
            <Link
              href={user ? '/konto' : '/konto/anmelden'}
              className="govuk-link app-nav-header__link"
              aria-current={isActive('/konto') ? 'page' : undefined}
              onClick={() => setOpenPathname(null)}
            >
              {user ? 'Mein Konto' : 'Einloggen'}
            </Link>
          </p>
          <div className="govuk-grid-row">
            <section className="govuk-grid-column-two-thirds-from-desktop">
              <h2 className="govuk-heading-m app-nav-header__drawer-heading">
                Angebote und Inhalte
              </h2>
              <ul
                className="app-nav-header__list app-nav-header__list--primary"
                style={
                  {
                    '--app-nav-rows': Math.ceil(navLinks.length / 2),
                  } as React.CSSProperties
                }
              >
                {navLinks.map((link) => {
                  const active = isActive(link.path);
                  return (
                    <li className="app-nav-header__list-item" key={link.path}>
                      <Link
                        href={link.path}
                        className="govuk-link app-nav-header__link"
                        aria-current={active ? 'page' : undefined}
                        onClick={() => setOpenPathname(null)}
                      >
                        {link.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
            <section className="govuk-grid-column-one-third-from-desktop app-nav-header__column--courses">
              <h2 className="govuk-heading-m app-nav-header__drawer-heading">
                Aktuelle Kurse
              </h2>
              <ul className="app-nav-header__list">
                {courses.map((course) => (
                  <li className="app-nav-header__list-item" key={course.path}>
                    <Link
                      href={course.path}
                      className="govuk-link app-nav-header__link"
                      aria-current={isActive(course.path) ? 'page' : undefined}
                      onClick={() => setOpenPathname(null)}
                    >
                      {course.name}
                    </Link>
                    <p className="app-nav-header__course-description">
                      {course.description}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </nav>
    </header>
  );
}
