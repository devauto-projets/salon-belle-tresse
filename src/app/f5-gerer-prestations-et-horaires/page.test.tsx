import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import Page from './page';

describe('page F5 - gérer les prestations et les horaires', () => {
  it('un seul titre principal et les trois actions de gestion', () => {
    const html = renderToStaticMarkup(<Page />);
    expect(html.match(/<h1[ >]/g)).toHaveLength(1);
    expect(html.toLowerCase()).toContain('prestation');
    expect(html.toLowerCase()).toContain('horaires');
    expect(html.toLowerCase()).toContain('lundi');
  });
});
