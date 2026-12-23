import React from 'react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, cleanup } from '@testing-library/react';
import type { Product } from '@salla.sa/twilight-theme-engine/types';
import { GhProductAccordion } from '../../../app/components/product/GhProductExtras';

const theme = vi.hoisted(() => ({ settings: {} as Record<string, unknown> }));
vi.mock('@salla.sa/twilight-theme-engine/providers', () => ({ useTwilight: () => ({ theme }) }));
vi.mock('@salla.sa/twilight-theme-engine/i18n', () => ({
  useTranslation: () => ({ t: (_k: string, fb?: string) => fb ?? _k, locale: 'en' }),
}));
vi.mock('../../../app/components/product/ProductDetails', () => ({ ProductDescription: () => null }));
vi.mock('../../../app/components/product/ProductMetadata', () => ({ ProductMetadata: () => null }));
vi.mock('../../../app/lib/whatsapp', () => ({ useStoreWhatsApp: () => '', waLink: () => '' }));

const bare = { id: 1, name: 'Piece', description: '', has_metadata: false } as unknown as Product;

afterEach(() => {
  cleanup();
  theme.settings = {};
});

describe('GhProductAccordion care panel', () => {
  // A store whose merchant never saved the theme settings sends no `gh_product_care`.
  it('falls back to the locale care text when the setting is unset', () => {
    const { container } = render(<GhProductAccordion product={bare} />);
    expect(container.querySelector('.gh-acc summary')?.textContent).toBe('Storage');
    expect(container.querySelector('.gh-acc__text')?.textContent).toMatch(/tightly closed/);
  });

  it("shows the merchant's own text", () => {
    theme.settings = { gh_product_care: 'Keep dry.' };
    const { container } = render(<GhProductAccordion product={bare} />);
    expect(container.querySelector('.gh-acc__text')?.textContent).toBe('Keep dry.');
  });

  it('hides the panels when the merchant empties the settings', () => {
    theme.settings = { gh_product_care: '', gh_product_returns: '' };
    const { container } = render(<GhProductAccordion product={bare} />);
    expect(container.querySelector('.gh-acc')).toBeNull();
  });
});
