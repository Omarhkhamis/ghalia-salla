import { memo } from 'react';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';
import { Branch } from '../../ghalia/Decor';
import { RailArrows, useRail } from '../../ghalia/Rail';
import { ProductRail } from '../../ghalia/ProductRail';
import { useBlockProducts } from '../../ghalia/useBlockProducts';
import { linkUrl, on, text } from '../../../lib/ghBlock';

/**
 * `gh-best-sellers` home block — a green panel (small line, title, sentence, a
 * coffee branch and the row's arrows) over a row of products. Products default
 * to the store's best sellers.
 * Styling: `04-components/gh-home.scss` (`.gh-best`).
 */
export const GhBestSellers = memo(function GhBestSellers({ data }: { data: Record<string, unknown> }) {
  const { t } = useTranslation();
  const rail = useRail();
  const { items, isLoading, isEmpty } = useBlockProducts(data.products, {
    fallback: 'best_selling',
    limit: data.limit,
    defaultLimit: 8,
  });
  if (isEmpty) return null;
  const title = text(data.title);

  return (
    <div className="gh-wrap gh-sec">
      <div className="gh-best">
        <Branch className="gh-best__branch" />
        <div>
          {text(data.eyebrow) && <p className="gh-eyebrow">{text(data.eyebrow)}</p>}
          {title && <h2>{title}</h2>}
          {text(data.subtitle) && <p className="gh-best__sub">{text(data.subtitle)}</p>}
        </div>
        <RailArrows state={rail.state} onPage={rail.page} className="gh-rnav--dark" />
      </div>
      <ProductRail
        rail={rail}
        items={items}
        isLoading={isLoading}
        moreUrl={on(data.show_more_card) ? linkUrl(data.display_all_url) : ''}
        moreLabel={t('blocks.home.display_all', 'View all')}
        label={title || undefined}
      />
    </div>
  );
});
