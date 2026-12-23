import { useState, type ReactNode, type RefObject } from 'react';
import { SallaPayments } from '@salla.sa/twilight-components-react/payments';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';
import { useTwilight } from '@salla.sa/twilight-theme-engine/providers';
import { useStoreWhatsApp, waLink } from '../../lib/whatsapp';
import { localized } from '../../lib/ghBlock';
import { ProductRail } from '../ghalia/ProductRail';
import { RailArrows, SectionHead, useRail } from '../ghalia/Rail';
import { useBlockProducts } from '../ghalia/useBlockProducts';

/**
 * Ghalia cart-page pieces (wired in `CartPage`): the store's payment methods
 * (`<salla-payments>`: only what the merchant enabled, with the SBC seal when
 * eligible) and the trust lines under the order summary, and the related row.
 * Styling: `04-components/gh-pages.scss`.
 */
export function GhCartTrust() {
  const { t, locale } = useTranslation();
  const { theme } = useTwilight();
  const number = useStoreWhatsApp();
  const shipText =
    localized((theme?.settings as Record<string, unknown> | undefined)?.gh_product_ship_text, locale) ??
    t('gh.pp.ship', 'Shipping to every city in the Kingdom');

  return (
    <div className="gh-cart-trust">
      <SallaPayments className="gh-cart-trust__pay" />
      <div className="gh-pp-ship">
        {shipText && (
          <div>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7" />
              <circle cx="7" cy="17.5" r="1.5" />
              <circle cx="17" cy="17.5" r="1.5" />
            </svg>
            {shipText}
          </div>
        )}
        <div>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <rect x="4" y="10" width="16" height="10" rx="2" />
            <path d="M8 10V7a4 4 0 0 1 8 0v3" />
          </svg>
          {t('gh.cart.secure', 'Secure payment through Salla')}
        </div>
        {number && (
          <div>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M20.5 12A8.5 8.5 0 0 1 8 19.5L3.5 20.5l1-4.3A8.5 8.5 0 1 1 20.5 12Z" />
            </svg>
            <a href={waLink(number)} target="_blank" rel="noopener noreferrer" className="gh-pp-ship__wa">
              {t('gh.cart.ask', 'A question before ordering? Talk to us on WhatsApp')}
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * "Goes with your cart": related to the first item, else the store's latest
 * products, so the row shows even when Salla has no recommendation.
 */
export function GhCartRelated({ productId }: { productId?: number }) {
  const { t } = useTranslation();
  const rail = useRail();
  const related = useBlockProducts(productId ? { source: 'related', source_value: productId } : null, {
    defaultLimit: 8,
  });
  const latest = useBlockProducts(related.isEmpty ? { source: 'latest' } : null, { defaultLimit: 8 });
  const { items, isLoading } = related.isEmpty ? latest : related;
  if (!isLoading && !items.length) return null;
  const title = t('gh.cart.suggest', 'Goes with your cart');
  return (
    <section className="gh-sec">
      <SectionHead title={title} arrows={<RailArrows state={rail.state} onPage={rail.page} />} />
      <ProductRail rail={rail} items={items} isLoading={isLoading} label={title} />
    </section>
  );
}

/**
 * Phones and tablets: a bar pinned above the bottom tab bar with the total and
 * "Complete order", so checkout is one tap away under a long cart. Same submit
 * as the summary's button (engine `CartSummary`): every item form must be
 * valid (required options), then `salla.cart.submit()`.
 */
export function GhCartBar({
  total,
  itemsRef,
}: {
  total: ReactNode;
  itemsRef: RefObject<HTMLDivElement | null>;
}) {
  const { t } = useTranslation();
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    const forms = itemsRef.current?.querySelectorAll<HTMLFormElement>('form[id^="item-"]') ?? [];
    if (![...forms].every((form) => form.reportValidity())) {
      window.salla?.notify?.error?.(window.salla.lang.get('common.messages.required_fields'));
      return;
    }
    setBusy(true);
    try {
      await window.salla?.cart.submit();
    } catch {
      /* the SDK shows its own error */
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="gh-cart-bar">
      <div className="gh-cart-bar__t">
        <b className="gh-price">{total}</b>
        <small>{t('gh.cart.total_tax', 'Total, tax included')}</small>
      </div>
      <button type="button" className="gh-btn gh-btn--dark" onClick={submit} disabled={busy} aria-busy={busy}>
        {t('pages.cart.complete_order', 'Complete Order')}
      </button>
    </div>
  );
}
