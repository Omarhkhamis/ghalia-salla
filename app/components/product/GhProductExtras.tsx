import type { ReactNode } from 'react';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';
import { useTwilight } from '@salla.sa/twilight-theme-engine/providers';
import type { Product } from '@salla.sa/twilight-theme-engine/types';
import { useStoreWhatsApp, waLink } from '../../lib/whatsapp';
import { localized } from '../../lib/ghBlock';
import { ProductDescription } from './ProductDetails';
import { ProductMetadata } from './ProductMetadata';

/**
 * Ghalia product-page pieces (wired in `ProductPage`):
 *  - {@link GhProductAssist}: shipping line and "ask us on WhatsApp";
 *  - {@link GhProductAccordion}: About the product (description) · Specifications
 *    (Salla metadata) · Storage · Returns (the last two are theme settings).
 * Styling: `04-components/gh-pages.scss`.
 */


function settingsOf(theme: unknown): Record<string, unknown> {
  return ((theme as { settings?: Record<string, unknown> } | undefined)?.settings ?? {}) as Record<
    string,
    unknown
  >;
}

const TruckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7" />
    <circle cx="7" cy="17.5" r="1.5" />
    <circle cx="17" cy="17.5" r="1.5" />
  </svg>
);
const ChatIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <path d="M20.5 12A8.5 8.5 0 0 1 8 19.5L3.5 20.5l1-4.3A8.5 8.5 0 1 1 20.5 12Z" />
  </svg>
);

export function GhProductAssist({ product }: { product: Product }) {
  const { t, locale } = useTranslation();
  const { theme } = useTwilight();
  const settings = settingsOf(theme);
  const number = useStoreWhatsApp();

  if (settings.gh_product_assist === false) return null;
  // The theme setting wins (empty hides the line); unset falls back to the locale text.
  const shipText =
    localized(settings.gh_product_ship_text, locale) ??
    t('gh.pp.ship', 'Shipping to every city in the Kingdom');
  if (!shipText && !number) return null;

  const askText = `${t('gh.pp.ask_msg', 'Hello, I have a question about')}: ${product.name}\n${product.url}`;

  return (
    <div className="gh-pp-ship">
      {shipText && (
        <div>
          <TruckIcon />
          {shipText}
        </div>
      )}
      {number && (
        <div>
          <ChatIcon />
          <a href={waLink(number, askText)} target="_blank" rel="noopener noreferrer" className="gh-pp-ship__wa">
            {t('gh.pp.ask', 'Not sure which one suits you? Ask us on WhatsApp')}
          </a>
        </div>
      )}
    </div>
  );
}

function Panel({ title, open, children }: { title: string; open?: boolean; children: ReactNode }) {
  return (
    <details className="gh-acc__item" open={open}>
      <summary>{title}</summary>
      <div className="gh-acc__bd">{children}</div>
    </details>
  );
}

export function GhProductAccordion({ product }: { product: Product }) {
  const { t, locale } = useTranslation();
  const { theme } = useTwilight();
  // The theme setting wins (empty hides the panel); unset — a store whose merchant never saved
  // the theme settings — falls back to the locale text, like the shipping line.
  const careText =
    localized(settingsOf(theme).gh_product_care, locale) ??
    t(
      'gh.pp.care_text',
      'Keep it tightly closed in its original pack, in a cool, dry place away from direct sun and strong smells.'
    );
  const returnsText =
    localized(settingsOf(theme).gh_product_returns, locale) ??
    t(
      'gh.pp.returns_text',
      'If the product arrives damaged or not as ordered, tell us within 24 hours of delivery with photos. Opened food products cannot be returned unless faulty.'
    );

  if (!product.description && !product.has_metadata && !careText && !returnsText) return null;

  return (
    <div className="gh-acc">
      {product.description && (
        <Panel title={t('gh.pp.about', 'About the product')} open>
          <ProductDescription product={product} />
        </Panel>
      )}
      {product.has_metadata && (
        <Panel title={t('gh.pp.specs', 'Specifications')}>
          <ProductMetadata />
        </Panel>
      )}
      {careText && (
        <Panel title={t('gh.pp.care', 'Storage')}>
          {/* Merchant text from a theme setting: plain text, line breaks kept by CSS. */}
          <p className="gh-acc__text">{careText}</p>
        </Panel>
      )}
      {returnsText && (
        <Panel title={t('gh.pp.returns', 'Exchange and returns')}>
          <p className="gh-acc__text">{returnsText}</p>
        </Panel>
      )}
    </div>
  );
}
