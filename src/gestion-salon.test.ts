import { describe, expect, it } from 'vitest';
import {
  ajouterPrestation,
  bloquerJour,
  creerSalon,
  creneauxDuJour,
  modifierHoraires,
} from './gestion-salon';

// 2025-06-02 est un lundi, 2025-06-03 un mardi.
const LUNDI = '2025-06-02';
const MARDI = '2025-06-03';

describe('F5 - gérer les prestations et les horaires', () => {
  it('étant donné un salon ouvert, quand je ne bloque rien, alors des créneaux sont proposés le lundi', () => {
    const salon = creerSalon();
    expect(creneauxDuJour(salon, LUNDI, 30).length).toBeGreaterThan(0);
  });

  it('étant donné le salon fermé lundi, quand je bloque ce jour, alors aucun créneau n’est proposé lundi', () => {
    const salon = bloquerJour(creerSalon(), 'lundi');
    expect(creneauxDuJour(salon, LUNDI, 30)).toEqual([]);
  });

  it('quand je bloque le lundi, alors les autres jours restent réservables', () => {
    const salon = bloquerJour(creerSalon(), 'lundi');
    expect(creneauxDuJour(salon, MARDI, 30).length).toBeGreaterThan(0);
  });

  it('bloquer un jour ne modifie pas le salon d’origine', () => {
    const salon = creerSalon();
    bloquerJour(salon, 'lundi');
    expect(creneauxDuJour(salon, LUNDI, 30).length).toBeGreaterThan(0);
  });

  it('quand je change les horaires du mardi, alors les créneaux restent dans la plage', () => {
    const salon = modifierHoraires(creerSalon(), 'mardi', {
      ouverture: '10:00',
      fermeture: '12:00',
    });
    expect(creneauxDuJour(salon, MARDI, 60)).toEqual(['10:00', '11:00']);
  });

  it('quand j’ajoute une prestation, alors elle figure dans la liste', () => {
    const salon = ajouterPrestation(creerSalon(), { nom: 'Soin du visage', dureeMinutes: 45 });
    expect(salon.prestations.map((prestation) => prestation.nom)).toContain('Soin du visage');
  });
});
