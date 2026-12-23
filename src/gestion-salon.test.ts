import { describe, expect, it } from 'vitest';
import {
  ajouterPrestation,
  bloquerJour,
  changerHoraires,
  creneauxDuJour,
  type ConfigurationSalon,
} from './gestion-salon';

const LUNDI = '2025-06-02';
const MARDI = '2025-06-03';

function salonOuvert(): ConfigurationSalon {
  const matin = { ouverture: '09:00', fermeture: '12:00' };
  return {
    prestations: [{ id: 'coupe', nom: 'Coupe', dureeMinutes: 30 }],
    horaires: {
      lundi: matin,
      mardi: matin,
      mercredi: matin,
      jeudi: matin,
      vendredi: matin,
      samedi: null,
      dimanche: null,
    },
    joursBloques: [],
  };
}

describe('F5 : bloquer un jour', () => {
  it('Étant donné un lundi ouvert, des créneaux sont proposés avant le blocage', () => {
    expect(creneauxDuJour(salonOuvert(), LUNDI, 'coupe')).toEqual([
      '09:00',
      '09:30',
      '10:00',
      '10:30',
      '11:00',
      '11:30',
    ]);
  });

  it('Quand je bloque ce lundi, Alors aucun créneau n’est proposé lundi', () => {
    const configuration = bloquerJour(salonOuvert(), LUNDI);
    expect(creneauxDuJour(configuration, LUNDI, 'coupe')).toEqual([]);
  });

  it('les autres jours restent réservables', () => {
    const configuration = bloquerJour(salonOuvert(), LUNDI);
    expect(creneauxDuJour(configuration, MARDI, 'coupe')).toHaveLength(6);
  });

  it('bloquer deux fois le même jour ne le note qu’une fois, sans modifier l’original', () => {
    const origine = salonOuvert();
    const configuration = bloquerJour(bloquerJour(origine, LUNDI), LUNDI);
    expect(configuration.joursBloques).toEqual([LUNDI]);
    expect(origine.joursBloques).toEqual([]);
  });

  it('un jour où le salon est fermé n’a aucun créneau', () => {
    expect(creneauxDuJour(salonOuvert(), '2025-06-07', 'coupe')).toEqual([]);
  });
});

describe('F5 : prestations et horaires', () => {
  it('une prestation ajoutée est proposée avec sa durée', () => {
    const configuration = ajouterPrestation(salonOuvert(), {
      id: 'couleur',
      nom: 'Couleur',
      dureeMinutes: 90,
    });
    expect(configuration.prestations.map((prestation) => prestation.id)).toEqual([
      'coupe',
      'couleur',
    ]);
    expect(creneauxDuJour(configuration, LUNDI, 'couleur')).toEqual([
      '09:00',
      '09:30',
      '10:00',
      '10:30',
    ]);
  });

  it('des horaires modifiés changent les créneaux du jour', () => {
    const configuration = changerHoraires(salonOuvert(), 'mardi', {
      ouverture: '14:00',
      fermeture: '15:00',
    });
    expect(creneauxDuJour(configuration, MARDI, 'coupe')).toEqual(['14:00', '14:30']);
    expect(creneauxDuJour(configuration, LUNDI, 'coupe')).toHaveLength(6);
  });

  it('une prestation inconnue n’a aucun créneau', () => {
    expect(creneauxDuJour(salonOuvert(), LUNDI, 'inconnue')).toEqual([]);
  });
});
