import { memo } from 'react';
import { Image, Link } from '@salla.sa/twilight-theme-engine/common';
import { Branch } from '../../ghalia/Decor';
import { imageUrl, linkUrl, rows, text } from '../../../lib/ghBlock';

/**
 * `gh-promo` home block — a dark banner (gifts, an offer, a season) with copy, a
 * button and up to three photos fanned out in arched frames.
 * Styling: `04-components/gh-home.scss` (`.gh-promo`).
 */
export const GhPromo = memo(function GhPromo({ data }: { data: Record<string, unknown> }) {
  const images = rows(data.images, 'images')
    .map((get) => imageUrl(get('image')))
    .filter(Boolean)
    .slice(0, 3);
  const url = linkUrl(data.button_url);
  const label = text(data.button_text);
  if (!text(data.title)) return null;
  return (
    <div className="gh-wrap gh-sec">
      <div className="gh-promo">
        <Branch className="gh-promo__branch" />
        <div>
          {text(data.eyebrow) && <p className="gh-eyebrow">{text(data.eyebrow)}</p>}
          <h2>{text(data.title)}</h2>
          {text(data.text) && <p className="gh-promo__p">{text(data.text)}</p>}
          {label && url && (
            <Link to={url} className="gh-btn gh-btn--light">
              {label}
            </Link>
          )}
        </div>
        {images.length > 0 && (
          <div className={`gh-promo__pics is-${images.length}`} aria-hidden="true">
            {images.map((src, i) => (
              <span key={`${src}${i}`}>
                <Image src={src} alt="" width={150} height={188} noWrapper objectFit="cover" sizes="150px" />
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
});
