import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { menu } from '@salla.sa/twilight-theme-engine/api/menu';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';
import { SallaComments } from '@salla.sa/twilight-components-react/comments';
import type { StaticPage } from '@salla.sa/twilight-theme-engine/routes/page';
import { Breadcrumb, Link } from '@salla.sa/twilight-theme-engine/common';
import { Branch } from '../ghalia/Decor';
import { useComments } from '@salla.sa/twilight-theme-engine/hooks/useComments';
import { HookSlot } from '@salla.sa/twilight-theme-engine/hooks/HookSlot';
import { BlockHookSlot } from '../common';

/** Engine `StaticPage` plus the `type` our forked loader threads through. */
export type PageWithType = StaticPage & { type?: string };

export interface PageSingleProps {
  page: PageWithType;
}

/** The store's information pages beside the text: the same footer menu, current one marked. */
function PagesNav({ title }: { title?: string }) {
  const { t, locale } = useTranslation();
  const { data } = useQuery({
    queryKey: ['menus', 'footer', locale],
    queryFn: () => menu.footer(),
    staleTime: 5 * 60 * 1000,
  });
  if (!data || data.length < 2) return null;
  return (
    <nav className="gh-info__nav" aria-label={t('gh.footer.info', 'Information')}>
      {data.map((item) => (
        <Link key={item.id} to={item.url} aria-current={item.title === title ? 'page' : undefined}>
          {item.title}
        </Link>
      ))}
    </nav>
  );
}

/**
 * Theme fork of the engine `PageSingle` (rendered by `app/routes/$slug.page-$id.tsx`).
 *
 * Adds the classic-storefront `information_page.information_page` app hook: on a
 * `customised` page the whole body IS the app-injected block, so we render only
 * the hook — exactly like `page-single.twig`. Every other page type keeps the
 * engine's breadcrumb + article + comments layout, keyed by the page id so
 * moving from one page to another loads the new page's comments.
 *
 * Partner-app hook slots (the engine page has none; named like `blog:single.*`):
 * `page:single.start` / `page:single.end` around the page, and
 * `page:single.content.start` / `page:single.content.end` around the body.
 *
 * Ghalia: a title band with the coffee branch, the text on the page itself (no
 * white card) and the footer menu's pages beside it.
 *
 * Upgrade notes: `FORKS.md`.
 */
export function PageSingle({ page }: PageSingleProps) {
  const { commentsKey } = useComments();

  // Matches the engine: strip `&nbsp;` from the merchant-authored HTML.
  const cleanContent = useMemo(
    () => (page.content ? page.content.replace(/&nbsp;/g, ' ') : ''),
    [page.content]
  );

  const hookContext = { page };

  if (page.type === 'customised') {
    return (
      <>
        <HookSlot name="page:single.start" context={hookContext} />
        <BlockHookSlot
          name="information_page.information_page"
          wrapper="s-information-page"
          className="!mt-0"
          scope={page.id != null ? { page_id: page.id } : undefined}
        />
        <HookSlot name="page:single.end" context={hookContext} />
      </>
    );
  }

  return (
    // Keyed by the page id: the loader gives every page the same `slug` (the route
    // id), and TanStack keeps the route mounted between two pages, so the comments
    // list would otherwise keep the page it first loaded for.
    <div key={page.id ?? page.slug} className="gh-info">
      <HookSlot name="page:single.start" context={hookContext} />
      <div className="gh-info__top">
        <Branch />
        <div className="gh-wrap">
          <Breadcrumb page={page} />
          <h1>{page.title}</h1>
        </div>
      </div>
      <div className="gh-wrap gh-info__grid">
        <PagesNav title={page.title} />
        <div className="content content--single-page">
          <HookSlot name="page:single.content.start" context={hookContext} />
          {cleanContent && (
            <div className="content-entry" dangerouslySetInnerHTML={{ __html: cleanContent }} />
          )}
          <HookSlot name="page:single.content.end" context={hookContext} />
          {page.id != null && (
            <SallaComments key={commentsKey} itemId={Number(page.id)} type={'page' as never} />
          )}
        </div>
      </div>
      <HookSlot name="page:single.end" context={hookContext} />
    </div>
  );
}
