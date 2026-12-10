import Link from 'next/link';
import type { ReactNode } from 'react';
import { APP_NAME, APP_TAGLINE, OFFICIAL_SYSTEM, OPERATOR } from '@/config/app';

// Franja de colores institucionales (decorativa). La comparten encabezado y pie.
export function BrandStripe() {
  return <div className="brand-stripe" aria-hidden="true" />;
}

// Encabezado común: franja institucional, banda con quién opera la plataforma
// (en texto: ningún logo de la Universidad), el
// isotipo del CEIM con el nombre y el aviso de que no es un sistema oficial
// (D17, Q9). Una sola vez por página.
export function SiteHeader({ href = '/', children }: { href?: string; children?: ReactNode }) {
  return (
    <header className="site-header">
      <BrandStripe />
      <div className="site-band">
        <p className="shell site-band__inner">
          <span className="site-band__university">{OPERATOR.university}</span>
          <span className="site-band__unit">
            <strong className="site-band__short">{OPERATOR.short}</strong>
            <span className="site-band__committee"> · {OPERATOR.committee}</span>
          </span>
        </p>
      </div>
      <div className="shell site-header__inner">
        <div className="stack-sm">
          <Link href={href} className="brand">
            {/* eslint-disable-next-line @next/next/no-img-element -- PNG estático ya dimensionado (public/brand) */}
            <img className="brand-mark" src="/brand/ceim.png" alt="" width={40} height={40} />
            <span>
              <span className="brand-name">{APP_NAME}</span>
              <span className="brand-tagline" lang="en">
                {APP_TAGLINE}
              </span>
            </span>
          </Link>
          {!OFFICIAL_SYSTEM && <p className="notice">No es un sistema oficial de la Universidad del Norte.</p>}
        </div>
        {children}
      </div>
    </header>
  );
}
