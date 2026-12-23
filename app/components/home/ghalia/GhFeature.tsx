import { memo } from 'react';
import { SectionHead } from '../../ghalia/Rail';
import { CardSkeletons } from '../../ghalia/ProductRail';
import { useBlockProducts } from '../../ghalia/useBlockProducts';
import { GhWideCard } from '../../product';
import { linkUrl, pickedCategory, text } from '../../../lib/ghBlock';

/**
 * `gh-feature` home block — a few products as large side-by-side cards (the
 * design's "Saudi coffee"): arched photo, name, short text, price and button.
 * Hand-picked products, or a category's.
 * Styling: `04-components/gh-home.scss` (`.gh-duo`).
 */
export const GhFeature = memo(function GhFeature({ data }: { data: Record<string, unknown> }) {
  const cat = pickedCategory(data.category);
  const { items, isLoading, isEmpty } = useBlockProducts(
    cat ? { source: 'categories', source_value: [cat.id] } : data.products,
    { fallback: 'latest', limit: data.limit, defaultLimit: 2 }
  );
  if (isEmpty) return null;
  return (
    <div className="gh-wrap gh-sec">
      <SectionHead
        title={text(data.title)}
        subtitle={text(data.subtitle)}
        viewAllUrl={linkUrl(data.display_all_url) || cat?.url}
      />
      <div className="gh-duo">
        {isLoading ? <CardSkeletons count={2} /> : items.map((p) => <GhWideCard key={p.id} product={p} />)}
      </div>
    </div>
  );
});
