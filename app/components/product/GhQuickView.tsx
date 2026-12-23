import { useEffect, useEffectEvent } from 'react';
import { useQuery } from '@tanstack/react-query';
import { product as productApi } from '@salla.sa/twilight-theme-engine/api/product';
import { Link } from '@salla.sa/twilight-theme-engine/common';
import { useProduct } from '@salla.sa/twilight-theme-engine/hooks/useProduct';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';
import type { Product } from '@salla.sa/twilight-theme-engine/types';
import { BottomSheet } from '../common';
import { AddToCartForm } from './AddToCartForm';
import { CardPhoto, CardPrice } from './GhCardParts';

/**
 * Quick view: a sheet from the bottom on phones, a dialog on larger screens, to
 * pick a product's options (weight) and add it without leaving the page. The
 * details load when it opens; the form is the product page's own, so options,
 * live price, stock and "notify me" behave the same. Closes once the product is
 * in the cart.
 * Styling: `04-components/gh-card.scss` (`.gh-qv`).
 */
function Body({ details }: { details: Product }) {
  const { product } = useProduct(details);
  return <AddToCartForm product={product} />;
}

export function GhQuickView({
  product,
  open,
  onClose,
}: {
  product: Product;
  open: boolean;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  // A list card must not stand in for the details: it has no options.
  const { data, isPlaceholderData, isError } = useQuery({
    ...productApi.queries.detail(String(product.id)),
    enabled: open,
  });
  const details = data && !isPlaceholderData ? data : null;

  const close = useEffectEvent(onClose);
  useEffect(() => {
    if (!open) return;
    const cart = window.salla?.cart?.event;
    const done = () => close();
    cart?.onItemAdded?.(done);
    return () => {
      cart?.offItemAdded?.(done);
    };
  }, [open]);

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title={product.name}
      className="gh-sheet gh-qv"
      header={
        <div className="gh-qv__head">
          <span className="gh-qv__ph">
            <CardPhoto product={product} sizes="76px" ratio="4/5" />
          </span>
          <div>
            <h3>{product.name}</h3>
            {!details && <CardPrice product={product} />}
          </div>
        </div>
      }
    >
      {details ? (
        <Body key={details.id} details={details} />
      ) : isError ? (
        <p className="gh-empty">{t('common.errors.error_occurred', 'Something went wrong')}</p>
      ) : (
        <div className="gh-skel gh-qv__skel" aria-hidden="true">
          <span className="gh-skel__ln gh-skel__ln--short" />
          <span className="gh-skel__btn" />
          <span className="gh-skel__btn" />
        </div>
      )}
      <Link to={product.url} className="gh-lnk gh-qv__more" onClick={onClose}>
        {t('gh.qv.details', 'Product details')}
      </Link>
    </BottomSheet>
  );
}
