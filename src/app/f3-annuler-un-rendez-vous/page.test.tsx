import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { annulerRendezVous, peutAnnuler } from '../../annulation';
import type { Creneau, RendezVous } from '../../annulation';
import Page from './page';

const rendezVousDemain: RendezVous = {
  id: 'rdv-1',
  creneauId: 'creneau-1',
  debut: new Date(2025, 5, 11, 10, 0),
};

const creneaux: Creneau[] = [
  { id: 'creneau-1', libre: false },
  { id: 'creneau-2', libre: false },
];

describe('F3 : annuler un rendez-vous', () => {
  it('étant donné un rendez-vous demain, quand je l’annule ce soir, alors le créneau est libéré', () => {
    const ceSoir = new Date(2025, 5, 10, 20, 0);
    expect(peutAnnuler(rendezVousDemain, ceSoir)).toBe(true);
    const resultat = annulerRendezVous(creneaux, rendezVousDemain, ceSoir);
    expect(resultat.annule).toBe(true);
    expect(resultat.creneaux.find((c) => c.id === 'creneau-1')?.libre).toBe(true);
  });

  it('l’annulation ne libère pas les autres créneaux', () => {
    const ceSoir = new Date(2025, 5, 10, 20, 0);
    const resultat = annulerRendezVous(creneaux, rendezVousDemain, ceSoir);
    expect(resultat.creneaux.find((c) => c.id === 'creneau-2')?.libre).toBe(false);
  });

  it('l’annulation est possible jusqu’à la veille à la dernière minute', () => {
    expect(peutAnnuler(rendezVousDemain, new Date(2025, 5, 10, 23, 59))).toBe(true);
  });

  it('le jour même, l’annulation est refusée et le créneau reste occupé', () => {
    const leJourMeme = new Date(2025, 5, 11, 8, 0);
    expect(peutAnnuler(rendezVousDemain, leJourMeme)).toBe(false);
    const resultat = annulerRendezVous(creneaux, rendezVousDemain, leJourMeme);
    expect(resultat.annule).toBe(false);
    expect(resultat.creneaux.find((c) => c.id === 'creneau-1')?.libre).toBe(false);
  });

  it('la liste d’origine n’est pas modifiée', () => {
    annulerRendezVous(creneaux, rendezVousDemain, new Date(2025, 5, 10, 20, 0));
    expect(creneaux.find((c) => c.id === 'creneau-1')?.libre).toBe(false);
  });

  it('la page a un seul titre principal et un bouton pour annuler', () => {
    const html = renderToStaticMarkup(<Page />);
    expect(html.match(/<h1[ >]/g)).toHaveLength(1);
    expect(html).toMatch(/<button[^>]*>[^<]*Annuler/);
  });
});
