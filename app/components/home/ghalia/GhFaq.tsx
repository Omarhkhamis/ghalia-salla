import { memo } from 'react';
import { Link } from '@salla.sa/twilight-theme-engine/common';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';
import { linkUrl, on, rows, text } from '../../../lib/ghBlock';
import { useStoreWhatsApp, waLink } from '../../../lib/whatsapp';

/**
 * `gh-faq` home block — questions as an accordion on a light olive band, with a
 * WhatsApp button (the store's number) and an optional link to the full page.
 * Styling: `04-components/gh-home.scss` (`.gh-faq`).
 */
export const GhFaq = memo(function GhFaq({ data }: { data: Record<string, unknown> }) {
  const { t } = useTranslation();
  const number = useStoreWhatsApp();
  const items = rows(data.items, 'items')
    .map((get) => ({ q: text(get('question')), a: text(get('answer')) }))
    .filter((x) => x.q && x.a);
  if (!items.length) return null;
  const url = linkUrl(data.url);
  return (
    <div className="gh-faq">
      <div className="gh-wrap gh-faq__grid">
        <div className="gh-faq__head">
          {text(data.eyebrow) && <p className="gh-eyebrow gh-eyebrow--oud">{text(data.eyebrow)}</p>}
          {text(data.title) && <h2>{text(data.title)}</h2>}
          {text(data.text) && <p>{text(data.text)}</p>}
          <div className="gh-faq__cta">
            {on(data.show_whatsapp) && number && (
              <a className="gh-btn gh-btn--dark" href={waLink(number)} target="_blank" rel="noopener noreferrer">
                {t('gh.faq.whatsapp', 'Chat on WhatsApp')}
              </a>
            )}
            {url && (
              <Link to={url} className="gh-lnk gh-lnk--line">
                {t('gh.faq.all', 'All questions')}
              </Link>
            )}
          </div>
        </div>
        <div className="gh-acc">
          {items.map((x, i) => (
            <details key={`${x.q}${i}`} className="gh-acc__item" open={i === 0}>
              <summary>{x.q}</summary>
              <div className="gh-acc__bd">
                <p className="gh-acc__text">{x.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
});
