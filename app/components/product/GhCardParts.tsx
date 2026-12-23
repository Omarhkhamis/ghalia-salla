import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { useRouterState } from '@tanstack/react-router';
import { SallaAddProductButton } from '@salla.sa/twilight-components-react/add-product-button';
import { useHostAttributes } from '@salla.sa/twilight-theme-engine/hooks/useHostAttributes';
import { useMoney } from '@salla.sa/twilight-theme-engine/hooks/useMoney';
import { useWishlist } from '@salla.sa/twilight-theme-engine/hooks/useWishlist';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';
import { useTwilight } from '@salla.sa/twilight-theme-engine/providers';
import { Image, Link } from '@salla.sa/twilight-theme-engine/common';
import type { Product } from '@salla.sa/twilight-theme-engine/types';
import { discountPercent } from '../../lib/ghBlock';
import { hasNoPhoto } from '../../lib/productImage';
import { registerNativeBookingHook } from '../../lib/nativeBooking';
import { CART_ROUTE_ID, PRODUCT_ROUTE_ID } from '../../lib/routeIds';
import { Branch } from '../ghalia/Decor';

/**
 * The pieces every Ghalia product card is made of ({@link GhProductCard} and
 * {@link GhWideCard}): photo or name tile, corner tag, heart, price and button.
 * Styling: `04-components/gh-card.scss`.
 */
const QuickView = lazy(() => import('./GhQuickView').then((m) => ({ default: m.GhQuickView })));

/** The photo; a product without one gets an oud-coloured tile with its category's name. */
export function CardPhoto({
  product,
  priority,
  sizes,
  ratio = '1/1',
}: {
  product: Product;
  priority?: boolean;
  sizes?: string;
  ratio?: string;
}) {
  const { store } = useTwilight();
  if (hasNoPhoto(product)) {
    return (
      <span className="gh-tile">
        <Branch />
        {store?.name && <small>{store.name}</small>}
        <b>{product.category?.name || product.name}</b>
      </span>
    );
  }
  return (
    <Image
      src={product.image?.url || (product as { thumbnail?: string }).thumbnail}
      alt={product.image?.alt || product.name}
      width={300}
      height={300}
      aspectRatio={ratio}
      objectFit="cover"
      sizes={sizes}
      srcSetWidths={[150, 300, 450, 600]}
      priority={priority}
    />
  );
}

/** One corner tag: out of stock › discount › pre-order label or the merchant's promotion title. */
export function CardTag({ product }: { product: Product }) {
  const { t } = useTranslation();
  if (product.is_out_of_stock) {
    return <span className="gh-tag gh-tag--out">{t('pages.products.out_of_stock', 'Out of stock')}</span>;
  }
  const pct = discountPercent(product);
  if (pct > 0) {
    return (
      <span className="gh-tag gh-tag--sale">
        {t('gh.card.discount', 'Save')} {pct}%
      </span>
    );
  }
  const label = typeof product.preorder?.label === 'string' ? product.preorder.label : '';
  return label || product.promotion_title ? (
    <span className="gh-tag">{label || product.promotion_title}</span>
  ) : null;
}

export function CardHeart({ id }: { id: number }) {
  const { t } = useTranslation();
  const wishlist = useWishlist();
  const on = wishlist.has(id);
  const toggle = useCallback(() => wishlist.toggle(id), [wishlist, id]);
  return (
    <button
      type="button"
      className={`gh-wish s-product-card-wishlist-btn${on ? ' is-on s-product-card-wishlist-added' : ''}`}
      data-id={id}
      aria-pressed={on}
      aria-label={t('pages.wishlist.toggle', 'Add or remove to wishlist')}
      onClick={toggle}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />
      </svg>
    </button>
  );
}

export function CardPrice({ product }: { product: Product }) {
  const { t } = useTranslation();
  const { format } = useMoney();
  const { currency } = useTwilight();
  if (product.donation?.can_donate) return null;
  const opts = { currency: currency?.code ?? product.currency };
  if (product.is_on_sale && product.sale_price) {
    return (
      <span className="gh-price">
        {format(product.sale_price, opts)}
        {product.regular_price ? <del>{format(product.regular_price, opts)}</del> : null}
      </span>
    );
  }
  if (product.starting_price) {
    return (
      <span className="gh-price">
        <small className="gh-price__from">{t('gh.card.from', 'From')}</small>
        {format(product.starting_price, opts)}
      </span>
    );
  }
  return <span className="gh-price">{format(product.price, opts)}</span>;
}

/**
 * The card's button. Salla's lists don't carry a product's options, so a product
 * with options (weights) opens the quick view, which loads them on the click —
 * one request, only when asked for. On the product and cart pages it links to the
 * product instead: Salla's options element reads the page's product id, which a
 * second product's form there would replace. Everything else is Salla's own add
 * button (cart, pre-order, booking, digital, "notify me").
 */
export function CardAction({ product }: { product: Product }) {
  const { t } = useTranslation();
  const { theme } = useTwilight();
  const [open, setOpen] = useState(false);
  const [opened, setOpened] = useState(false);
  const linkOnly = useRouterState({
    select: (s) => s.matches.some((m) => m.routeId === PRODUCT_ROUTE_ID || m.routeId === CART_ROUTE_ID),
  });
  const addRef = useHostAttributes({ fill: 'solid', width: 'wide', 'loader-position': 'center' });

  useEffect(() => {
    registerNativeBookingHook();
  }, []);

  const out = !!product.is_out_of_stock;
  if (!out && product.has_options && product.type === 'product') {
    const label = t('gh.card.choose', 'Choose weight');
    return (
      <div className="gh-card__add">
        {linkOnly ? (
          <Link to={product.url} className="gh-card__btn">
            {label}
          </Link>
        ) : (
          <button
            type="button"
            className="gh-card__btn"
            aria-haspopup="dialog"
            aria-label={`${label}: ${product.name}`}
            onClick={() => {
              setOpened(true);
              setOpen(true);
            }}
          >
            {label}
          </button>
        )}
        {opened && (
          <Suspense>
            <QuickView product={product} open={open} onClose={() => setOpen(false)} />
          </Suspense>
        )}
      </div>
    );
  }

  const notify =
    theme?.settings?.notify_when_available_in_card !== false &&
    out &&
    product.type !== 'donating' &&
    product.type !== 'financial_support';
  return (
    <div className={`gh-card__add${out ? ' is-out' : ''}`}>
      <SallaAddProductButton
        ref={addRef}
        fill="solid"
        width="wide"
        productId={product.id}
        productStatus={notify ? 'out-and-notify' : product.status}
        productType={product.type}
        hasPreOrder={product.has_preorder_campaign}
      />
    </div>
  );
}
