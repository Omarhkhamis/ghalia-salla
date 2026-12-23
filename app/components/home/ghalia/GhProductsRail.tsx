import { memo } from 'react';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';
import { RailArrows, SectionHead, useRail } from '../../ghalia/Rail';
import { linkUrl, on, pickedCategory, text } from '../../../lib/ghBlock';
import { ProductRail } from '../../ghalia/ProductRail';
import { useBlockProducts } from '../../ghalia/useBlockProducts';

/**
 * `gh-products-rail` home block — a titled row of product cards with arrows, a
 * progress bar and an optional closing "View all" card. Repeat it for any
 * section (Turkish, Hijazi, gifts…).
 * The merchant picks the products by hand, or a category (`category`,
 * which wins and keeps the row current as products are added), and the
 * background (`plain`, or the warm `wall` gradient). "View all" defaults to the
 * picked category.
 * Styling: `04-components/gh-home.scss` (`.gh-rail-sec`).
 */
export const GhProductsRail = memo(function GhProductsRail({ data }: { data: Record<string, unknown> }) {
  const { t } = useTranslation();
  const rail = useRail();
  const cat = pickedCategory(data.category);
  const source = cat ? { source: 'categories', source_value: [cat.id] } : data.products;
  const { items, isLoading, isEmpty } = useBlockProducts(source, {
    fallback: 'latest',
    limit: data.limit,
    defaultLimit: 10,
  });
  if (isEmpty) return null;

  const title = text(data.title);
  const allUrl = linkUrl(data.display_all_url) || cat?.url || '';
  const bg = typeof data.background === 'string' ? data.background : Array.isArray(data.background) ? String((data.background[0] as { value?: string })?.value ?? '') : '';

  return (
    <div className={`gh-rail-sec gh-sec${bg === 'wall' ? ' gh-rail-sec--wall' : ''}`}>
      <div className="gh-wrap">
        <SectionHead
          title={title}
          subtitle={text(data.subtitle)}
          viewAllUrl={allUrl}
          arrows={<RailArrows state={rail.state} onPage={rail.page} />}
        />
        <ProductRail
          rail={rail}
          items={items}
          isLoading={isLoading}
          moreUrl={on(data.show_more_card) ? allUrl : ''}
          moreLabel={t('blocks.home.display_all', 'View all')}
          label={title || undefined}
        />
      </div>
    </div>
  );
});
