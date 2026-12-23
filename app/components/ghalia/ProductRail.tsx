import type { Product } from '@salla.sa/twilight-theme-engine/types';
import { ProductCard } from '../product';
import { MoreCard, RailTrack, type useRail } from './Rail';

/** Grey card-shaped placeholders while a block's products load (reserves the row's height). */
export function CardSkeletons({ count = 4 }: { count?: number }) {
  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="gh-skel" aria-hidden="true">
          <span className="gh-skel__ph" />
          <span className="gh-skel__ln" />
          <span className="gh-skel__ln gh-skel__ln--short" />
          <span className="gh-skel__btn" />
        </div>
      ))}
    </>
  );
}

/** The products row shared by every Ghalia product block. */
export function ProductRail({
  rail,
  items,
  isLoading,
  moreUrl,
  moreLabel,
  label,
}: {
  rail: ReturnType<typeof useRail>;
  items: Product[];
  isLoading: boolean;
  moreUrl?: string;
  moreLabel?: string;
  label?: string;
}) {
  return (
    <RailTrack rail={rail} className="gh-prail" label={label}>
      {isLoading ? (
        <CardSkeletons />
      ) : (
        <>
          {items.map((p) => (
            <ProductCard key={p.id} product={p} layout="vertical" />
          ))}
          {moreUrl && moreLabel && <MoreCard url={moreUrl} label={moreLabel} />}
        </>
      )}
    </RailTrack>
  );
}
