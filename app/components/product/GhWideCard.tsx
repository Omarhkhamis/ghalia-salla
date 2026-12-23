import { memo } from 'react';
import { Link } from '@salla.sa/twilight-theme-engine/common';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';
import type { Product } from '@salla.sa/twilight-theme-engine/types';
import { CardAction, CardHeart, CardPhoto, CardPrice, CardTag } from './GhCardParts';

/**
 * Large product card of the `gh-feature` home block: an arched photo beside the
 * name, the product's subtitle, price and button.
 * Styling: `04-components/gh-card.scss` (`.gh-wide`).
 */
export const GhWideCard = memo(function GhWideCard({ product }: { product: Product }) {
  const { t } = useTranslation();
  return (
    <article className={`gh-wide${product.is_out_of_stock ? ' is-out' : ''}`} data-product-id={product.id}>
      <div className="gh-wide__media">
        <Link to={product.url} className="gh-wide__ph" aria-label={product.name}>
          <CardPhoto product={product} ratio="4/5" sizes="(min-width: 1100px) 230px, (min-width: 600px) 38vw, 88vw" />
        </Link>
        <CardTag product={product} />
        <CardHeart id={Number(product.id)} />
      </div>
      <div className="gh-wide__body">
        {product.category?.name && <span className="gh-card__cat">{product.category.name}</span>}
        <h3>
          <Link to={product.url}>{product.name}</Link>
        </h3>
        {product.subtitle && <p>{product.subtitle}</p>}
        <div className="gh-card__row">
          <CardPrice product={product} />
          <small>{t('gh.card.tax', 'Tax included')}</small>
        </div>
        <CardAction product={product} />
      </div>
    </article>
  );
});
