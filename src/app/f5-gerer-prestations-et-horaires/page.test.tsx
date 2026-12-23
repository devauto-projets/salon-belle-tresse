import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import Page from './page';

describe('F5 : page de gestion des prestations et des horaires', () => {
  const html = renderToStaticMarkup(<Page />);

  it('a un seul titre principal', () => {
    expect(html.match(/<h1[ >]/g)).toHaveLength(1);
  });

  it('permet de bloquer un jour', () => {
    expect(html).toMatch(/bloquer/i);
  });

  it('présente les horaires de chaque jour, dont le lundi', () => {
    expect(html).toMatch(/lundi/i);
    expect(html).toMatch(/mardi/i);
  });

  it('permet d’ajouter une prestation', () => {
    expect(html).toMatch(/prestation/i);
    expect(html).toMatch(/ajouter/i);
  });

  it('étiquette chaque champ de saisie', () => {
    const champs = html.match(/<(input|select)[ >]/g) ?? [];
    const etiquettes = html.match(/<label[ >]/g) ?? [];
    expect(champs.length).toBeGreaterThan(0);
    expect(etiquettes.length).toBeGreaterThanOrEqual(champs.length);
  });
});
