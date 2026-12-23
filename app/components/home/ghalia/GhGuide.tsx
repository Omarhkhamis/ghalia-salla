import { memo } from 'react';
import { Link } from '@salla.sa/twilight-theme-engine/common';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';
import { Branch } from '../../ghalia/Decor';
import { linkUrl, rows, text } from '../../../lib/ghBlock';

/**
 * `gh-guide` home block — "Which coffee suits you?": a green band with the
 * question on one side and numbered types along a line on the other.
 * Styling: `04-components/gh-home.scss` (`.gh-guide`).
 */
export const GhGuide = memo(function GhGuide({ data }: { data: Record<string, unknown> }) {
  const { t } = useTranslation();
  const steps = rows(data.steps, 'steps')
    .map((get) => ({ label: text(get('label')), title: text(get('title')), text: text(get('text')), url: linkUrl(get('url')) }))
    .filter((s) => s.title);
  if (!steps.length) return null;
  return (
    <div className="gh-guide">
      <Branch className="gh-guide__branch" />
      <div className="gh-wrap gh-guide__grid">
        <div className="gh-guide__head">
          {text(data.eyebrow) && <p className="gh-eyebrow">{text(data.eyebrow)}</p>}
          {text(data.title) && <h2>{text(data.title)}</h2>}
          {text(data.text) && <p>{text(data.text)}</p>}
        </div>
        <ol className="gh-guide__steps">
          {steps.map((s, i) => (
            <li key={`${s.title}${i}`}>
              <small>
                {String(i + 1).padStart(2, '0')}
                {s.label && ` · ${s.label}`}
              </small>
              <h3>{s.title}</h3>
              {s.text && <p>{s.text}</p>}
              {s.url && (
                <Link to={s.url} aria-label={`${t('gh.guide.shop', 'Shop now')}: ${s.title}`}>
                  {t('gh.guide.shop', 'Shop now')}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
});
