import { memo, useId } from 'react';
import branchUrl from '../../assets/branch.webp';

/**
 * Ghalia decorative pieces: the painted coffee branch from the brand's
 * packaging, and the round seal with text running around it. Both are
 * decorative (hidden from screen readers).
 * Styling: `04-components/gh-base.scss`.
 */
export const Branch = memo(function Branch({
  className = '',
  eager = false,
}: {
  className?: string;
  /** First screen (hero): load with the page. */
  eager?: boolean;
}) {
  return (
    <img
      className={`gh-branch ${className}`}
      src={branchUrl}
      alt=""
      aria-hidden="true"
      width={520}
      height={570}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  );
});

/** Green seal: `text` around the edge (twice, to close the circle), `center` in the middle. */
export function Seal({ text, center }: { text: string; center: string }) {
  const id = `ghSeal${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  if (!text && !center) return null;
  return (
    <span className="gh-seal" aria-hidden="true">
      {text && (
        <svg viewBox="0 0 200 200" focusable="false">
          <defs>
            <path id={id} d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" />
          </defs>
          <text>
            <textPath href={`#${id}`} textLength="470">{`${text} · ${text} · `}</textPath>
          </text>
        </svg>
      )}
      {center && <b>{center}</b>}
    </span>
  );
}
