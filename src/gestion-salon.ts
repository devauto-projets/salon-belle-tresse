export const JOURS = [
  'lundi',
  'mardi',
  'mercredi',
  'jeudi',
  'vendredi',
  'samedi',
  'dimanche',
] as const;

export type Jour = (typeof JOURS)[number];

export interface Prestation {
  nom: string;
  dureeMinutes: number;
}

export interface PlageHoraire {
  ouverture: string;
  fermeture: string;
}

export interface HorairesJour extends PlageHoraire {
  jour: Jour;
}

export interface Salon {
  prestations: readonly Prestation[];
  horaires: readonly HorairesJour[];
  joursBloques: readonly Jour[];
}

const JOURS_DE_SEMAINE_JS: readonly Jour[] = [
  'dimanche',
  'lundi',
  'mardi',
  'mercredi',
  'jeudi',
  'vendredi',
  'samedi',
];

/** Salon par défaut : ouvert de 9 h à 18 h, sauf le dimanche. */
export function creerSalon(): Salon {
  return {
    prestations: [{ nom: 'Coupe', dureeMinutes: 30 }],
    horaires: JOURS.map((jour) => ({ jour, ouverture: '09:00', fermeture: '18:00' })),
    joursBloques: ['dimanche'],
  };
}

export function jourDepuis(valeur: string): Jour | undefined {
  return JOURS.find((jour) => jour === valeur);
}

export function bloquerJour(salon: Salon, jour: Jour): Salon {
  if (salon.joursBloques.includes(jour)) {
    return salon;
  }
  return { ...salon, joursBloques: [...salon.joursBloques, jour] };
}

export function debloquerJour(salon: Salon, jour: Jour): Salon {
  return { ...salon, joursBloques: salon.joursBloques.filter((bloque) => bloque !== jour) };
}

export function modifierHoraires(salon: Salon, jour: Jour, plage: PlageHoraire): Salon {
  return {
    ...salon,
    horaires: salon.horaires.map((horaire) =>
      horaire.jour === jour ? { jour, ...plage } : horaire,
    ),
  };
}

export function ajouterPrestation(salon: Salon, prestation: Prestation): Salon {
  return { ...salon, prestations: [...salon.prestations, prestation] };
}

function enMinutes(heure: string): number {
  const [h = '0', m = '0'] = heure.split(':');
  return Number(h) * 60 + Number(m);
}

function formater(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

/** Créneaux de début possibles pour une date (AAAA-MM-JJ) et une durée donnée. */
export function creneauxDuJour(salon: Salon, date: string, dureeMinutes: number): string[] {
  if (dureeMinutes <= 0) {
    return [];
  }
  const jour = JOURS_DE_SEMAINE_JS.find(
    (_, index) => index === new Date(`${date}T00:00:00Z`).getUTCDay(),
  );
  if (jour === undefined || salon.joursBloques.includes(jour)) {
    return [];
  }
  const horaire = salon.horaires.find((h) => h.jour === jour);
  if (horaire === undefined) {
    return [];
  }
  const fin = enMinutes(horaire.fermeture);
  const creneaux: string[] = [];
  for (
    let debut = enMinutes(horaire.ouverture);
    debut + dureeMinutes <= fin;
    debut += dureeMinutes
  ) {
    creneaux.push(formater(debut));
  }
  return creneaux;
}
