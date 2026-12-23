import { GhProductCard, type GhProductCardProps } from './GhProductCard';

/**
 * The theme's product card, used by the theme's own blocks and pages. It is the
 * Ghalia card ({@link GhProductCard}), which is also registered as
 * `product:card` in `app/router.tsx` so the engine's lists render it too.
 */
export function ProductCard(props: GhProductCardProps) {
  return <GhProductCard {...props} />;
}
