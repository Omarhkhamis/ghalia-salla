import { memo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { category as categoryApi } from '@salla.sa/twilight-theme-engine/api/category';
import { Link } from '@salla.sa/twilight-theme-engine/common';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';
import { SectionHead } from '../../ghalia/Rail';
import { categories, on, text } from '../../../lib/ghBlock';

/**
 * `gh-categories` home block — "Shop by type": one coloured arch per category,
 * numbered, in the brand's colours in turn, closed by an "All" arch that opens
 * every product. Categories are the ones picked in the editor, else the store's
 * top-level ones. Counts show only when Salla sends them.
 * Styling: `04-components/gh-home.scss` (`.gh-cats`).
 */
const TONES = ['sand', 'green', 'oud', 'paper'] as const;

export const GhCategories = memo(function GhCategories({ data }: { data: Record<string, unknown> }) {
  const { t } = useTranslation();
  const picked = categories(data.categories);
  const { data: store } = useQuery({ ...categoryApi.queries.list(), enabled: !picked.length });
  const list = (picked.length ? picked : (store ?? [])).filter((c) => c.name && c.url);
  if (!list.length) return null;
  const showCount = on(data.show_count);
  const all = t('gh.cats.all', 'All products');

  return (
    <div className="gh-wrap gh-sec gh-cats">
      <SectionHead title={text(data.title)} subtitle={text(data.subtitle)} viewAllUrl="/products" viewAllLabel={all} />
      <div className="gh-cats__row">
        {list.map((c, i) => (
          <Link key={c.id ?? c.url} to={c.url ?? ''} className="gh-cat-arch">
            <span className={`gh-cat-arch__a is-${TONES[i % TONES.length]}`} aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <b>{c.name}</b>
            {showCount && !!c.products_count && (
              <small>
                {c.products_count === 1
                  ? t('gh.cats.one', '1 product')
                  : c.products_count === 2
                    ? t('gh.cats.two', '2 products')
                    : `${c.products_count} ${
                        c.products_count > 10
                          ? t('gh.cats.many', 'products')
                          : t('gh.cats.count', 'products')
                      }`}
              </small>
            )}
          </Link>
        ))}
        {on(data.show_all) && (
          <Link to="/products" className="gh-cat-arch">
            <span className="gh-cat-arch__a is-ink" aria-hidden="true">
              {t('gh.cat.all', 'All')}
            </span>
            <b>{all}</b>
          </Link>
        )}
      </div>
    </div>
  );
});
