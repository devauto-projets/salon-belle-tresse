import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { annulerRendezVous } from '../../annulation';
import Page from './page';

const ce_soir = new Date(2025, 5, 10, 20, 0);

describe('F3 : annuler un rendez-vous', () => {
  it('étant donné un rendez-vous demain, quand je l’annule ce soir, alors le créneau est libéré', () => {
    const rendezVous = { id: 'rdv-1', debut: new Date(2025, 5, 11, 10, 0) };
    const resultat = annulerRendezVous(rendezVous, ['rdv-1', 'rdv-2'], ce_soir);
    expect(resultat.annule).toBe(true);
    expect(resultat.creneauxOccupes).not.toContain('rdv-1');
    expect(resultat.creneauxOccupes).toContain('rdv-2');
  });

  it('un rendez-vous le jour même ne peut plus être annulé : le créneau reste occupé', () => {
    const rendezVous = { id: 'rdv-3', debut: new Date(2025, 5, 10, 22, 0) };
    const resultat = annulerRendezVous(rendezVous, ['rdv-3'], ce_soir);
    expect(resultat.annule).toBe(false);
    expect(resultat.creneauxOccupes).toEqual(['rdv-3']);
  });

  it('la page a un seul titre principal, dans la zone principale', () => {
    const html = renderToStaticMarkup(<Page />);
    expect(html.match(/<h1[ >]/g)).toHaveLength(1);
    expect(html).toContain('<main');
    expect(html.toLowerCase()).toContain('annuler');
  });
});
