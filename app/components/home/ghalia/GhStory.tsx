import { memo } from 'react';
import { Image, Link } from '@salla.sa/twilight-theme-engine/common';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';
import { Branch, Seal } from '../../ghalia/Decor';
import { imageUrl, linkUrl, on, rows, text } from '../../../lib/ghBlock';

/**
 * `gh-story` home block — "Our story": two arched photos with a coffee branch
 * and a round seal on one side; title, lead, text, numbered values and a link on
 * the other. Every word and image is a block field.
 * Styling: `04-components/gh-home.scss` (`.gh-story`).
 */
export const GhStory = memo(function GhStory({ data }: { data: Record<string, unknown> }) {
  const { t } = useTranslation();
  const main = imageUrl(data.image_main);
  const small = imageUrl(data.image_small);
  const url = linkUrl(data.url);
  const values = rows(data.values, 'values')
    .map((get) => ({ title: text(get('title')), text: text(get('text')) }))
    .filter((v) => v.title);
  if (!text(data.title) && !text(data.text)) return null;

  return (
    <div className={`gh-story${main ? '' : ' gh-story--text'}`}>
      <div className="gh-wrap gh-story__grid">
        {main && (
          <div className="gh-story__media">
            {on(data.show_branches) && <Branch className="gh-story__branch" />}
            <div className="gh-story__a">
              <Image src={main} alt="" width={520} height={693} noWrapper objectFit="cover" sizes="(min-width: 900px) 345px, 78vw" />
            </div>
            {small && (
              <div className="gh-story__b">
                <Image src={small} alt="" width={300} height={400} noWrapper objectFit="cover" sizes="(min-width: 900px) 195px, 44vw" />
              </div>
            )}
            <Seal text={text(data.seal_text)} center={text(data.seal_center)} />
          </div>
        )}
        <div className="gh-story__txt">
          {text(data.eyebrow) && <p className="gh-eyebrow gh-eyebrow--oud">{text(data.eyebrow)}</p>}
          <h2>
            {text(data.title)} {text(data.title_accent) && <em>{text(data.title_accent)}</em>}
          </h2>
          {text(data.lead) && <p className="gh-story__lead">{text(data.lead)}</p>}
          {text(data.text) && <p className="gh-story__p">{text(data.text)}</p>}
          {values.length > 0 && (
            <ol className="gh-values">
              {values.map((v, i) => (
                <li key={v.title}>
                  <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <b>{v.title}</b>
                  {v.text && <small>{v.text}</small>}
                </li>
              ))}
            </ol>
          )}
          {url && (
            <Link to={url} className="gh-lnk gh-lnk--line">
              {text(data.url_text) || t('gh.story.more', 'Read our story')}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
});
