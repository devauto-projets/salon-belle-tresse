import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import Page from './page';

describe('page F2 : payer l’acompte des tresses longues', () => {
  const html = renderToStaticMarkup(<Page />);

  it('a un seul titre principal mentionnant l’acompte', () => {
    expect(html.match(/<h1[ >]/g)).toHaveLength(1);
    expect(html).toMatch(/<h1[^>]*>[^<]*acompte[^<]*<\/h1>/i);
  });

  it('propose le paiement par Mobile Money', () => {
    expect(html).toMatch(/mobile money/i);
  });

  it('étiquette chaque champ du formulaire', () => {
    const champs = html.match(/<(input|select)[ >]/g) ?? [];
    const etiquettes = html.match(/<label[ >]/g) ?? [];
    expect(champs.length).toBeGreaterThan(0);
    expect(etiquettes.length).toBeGreaterThanOrEqual(champs.length);
  });

  it('offre un bouton pour payer l’acompte', () => {
    expect(html).toMatch(/<button[^>]*>[^<]*payer[^<]*<\/button>/i);
  });

  it('n’affiche pas de confirmation avant le paiement', () => {
    expect(html).not.toMatch(/rendez-vous est confirmé/i);
  });
});
