import { memo } from 'react';
import { Link } from '@salla.sa/twilight-theme-engine/common';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';
import type { Product } from '@salla.sa/twilight-theme-engine/types';
import { CardAction, CardHeart, CardPhoto, CardPrice, CardTag } from './GhCardParts';

/**
 * Ghalia product card (registered as `product:card` in `app/router.tsx`, so
 * every engine list — category, search, offers, related, wishlist — uses it):
 * a cream card with the photo, one corner tag, a heart, the category, the name,
 * the price with the tax note, and a full-width button.
 *
 * Never render the engine `ProductCard` here: it resolves `product:card` back to
 * this component (infinite loop).
 * Styling: `04-components/gh-card.scss`.
 */
export type GhCardLayout = 'vertical' | 'horizontal' | 'fullImage' | 'minimal' | 'special';

export interface GhProductCardProps {
  product: Product;
  layout?: GhCardLayout;
  className?: string;
  withShadow?: boolean;
  withQuantity?: boolean;
  withoutAddButton?: boolean;
  index?: number;
  imagePriority?: boolean;
  sizes?: string;
}

const SIZES = '(min-width: 1080px) 25vw, (min-width: 760px) 33vw, 46vw';

export const GhProductCard = memo(function GhProductCard({
  product,
  layout = 'vertical',
  className = '',
  withoutAddButton = false,
  imagePriority = false,
  sizes,
}: GhProductCardProps) {
  const { t } = useTranslation();
  return (
    <article
      id={`product-card-${product.id}`}
      data-product-id={product.id}
      className={[
        'gh-card',
        's-product-card-entry',
        layout === 'horizontal' ? 'gh-card--horizontal' : 'gh-card--vertical',
        product.is_out_of_stock && 'is-out',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="gh-card__media">
        <Link to={product.url} className="gh-card__ph" aria-label={product.name}>
          <CardPhoto product={product} priority={imagePriority} sizes={sizes ?? SIZES} />
        </Link>
        <CardTag product={product} />
        <CardHeart id={Number(product.id)} />
      </div>
      <div className="gh-card__info">
        {product.category?.name && <span className="gh-card__cat">{product.category.name}</span>}
        <h3 className="gh-card__title">
          <Link to={product.url}>{product.name}</Link>
        </h3>
        <div className="gh-card__row">
          <CardPrice product={product} />
          <small>{t('gh.card.tax', 'Tax included')}</small>
        </div>
        {!withoutAddButton && <CardAction product={product} />}
      </div>
    </article>
  );
});
