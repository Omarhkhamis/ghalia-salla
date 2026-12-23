import { memo } from 'react';
import { Image } from '@salla.sa/twilight-theme-engine/common';
import { Branch } from '../../ghalia/Decor';
import { imageUrl, on, text } from '../../../lib/ghBlock';

/**
 * `gh-hero` home block — the white opening panel: a small line, the headline
 * with one highlighted part, a sentence, and the product photo standing in an
 * arched window with a coffee branch over its corner and a round stamp.
 * No button, on the client's request: visitors scroll into the store.
 * Styling: `04-components/gh-home.scss` (`.gh-hero`).
 */
export const GhHero = memo(function GhHero({
  data,
  priority,
}: {
  data: Record<string, unknown>;
  priority?: boolean;
}) {
  const eyebrow = text(data.eyebrow);
  const title = text(data.title);
  const accent = text(data.title_accent);
  const body = text(data.text);
  const image = imageUrl(data.image);
  const stamp = text(data.stamp);
  const branches = on(data.show_branches);
  if (!title && !accent && !image) return null;

  return (
    <div className="gh-wrap">
      <div className={`gh-hero${image ? '' : ' gh-hero--text'}`}>
        {branches && <Branch className="gh-hero__shadow" eager={priority} />}
        <div className="gh-hero__txt">
          {eyebrow && <span className="gh-hero__eye">{eyebrow}</span>}
          {(title || accent) && (
            <h2 className="gh-hero__title">
              {title} {accent && <em>{accent}</em>}
            </h2>
          )}
          {body && <p>{body}</p>}
        </div>
        {image && (
          <div className="gh-hero__media">
            <div className="gh-hero__arch">
              <Image
                src={image}
                alt={`${title} ${accent}`.trim()}
                width={400}
                height={500}
                noWrapper
                objectFit="cover"
                priority={priority}
                sizes="(min-width: 900px) 310px, 70vw"
              />
            </div>
            {branches && <Branch className="gh-hero__branch" eager={priority} />}
            {stamp && <span className="gh-hero__stamp">{stamp}</span>}
          </div>
        )}
      </div>
    </div>
  );
});
