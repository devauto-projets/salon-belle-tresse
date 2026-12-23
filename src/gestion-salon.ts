export type Jour = 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi' | 'samedi' | 'dimanche';

export const JOURS: readonly Jour[] = [
  'lundi',
  'mardi',
  'mercredi',
  'jeudi',
  'vendredi',
  'samedi',
  'dimanche',
];

export interface Prestation {
  id: string;
  nom: string;
  dureeMinutes: number;
}

export interface Horaire {
  ouverture: string;
  fermeture: string;
}

export interface ConfigurationSalon {
  prestations: Prestation[];
  horaires: Record<Jour, Horaire | null>;
  joursBloques: string[];
}

const PAS_MINUTES = 30;

function enMinutes(heure: string): number {
  return Number(heure.slice(0, 2)) * 60 + Number(heure.slice(3, 5));
}

function enHeure(minutes: number): string {
  const heures = String(Math.floor(minutes / 60)).padStart(2, '0');
  const reste = String(minutes % 60).padStart(2, '0');
  return `${heures}:${reste}`;
}

export function horairesDuJour(configuration: ConfigurationSalon, jour: Jour): Horaire | null {
  const trouve = Object.entries(configuration.horaires).find(([nom]) => nom === jour);
  return trouve?.[1] ?? null;
}

function jourDeLaDate(date: string): Jour | undefined {
  const numero = new Date(`${date}T00:00:00Z`).getUTCDay();
  return JOURS[(numero + 6) % 7];
}

export function ajouterPrestation(
  configuration: ConfigurationSalon,
  prestation: Prestation,
): ConfigurationSalon {
  return { ...configuration, prestations: [...configuration.prestations, prestation] };
}

export function changerHoraires(
  configuration: ConfigurationSalon,
  jour: Jour,
  horaire: Horaire | null,
): ConfigurationSalon {
  return { ...configuration, horaires: { ...configuration.horaires, [jour]: horaire } };
}

export function bloquerJour(configuration: ConfigurationSalon, date: string): ConfigurationSalon {
  if (configuration.joursBloques.includes(date)) {
    return { ...configuration, joursBloques: [...configuration.joursBloques] };
  }
  return { ...configuration, joursBloques: [...configuration.joursBloques, date] };
}

export function creneauxDuJour(
  configuration: ConfigurationSalon,
  date: string,
  idPrestation: string,
): string[] {
  const prestation = configuration.prestations.find((element) => element.id === idPrestation);
  if (!prestation || configuration.joursBloques.includes(date)) {
    return [];
  }
  const jour = jourDeLaDate(date);
  if (!jour) {
    return [];
  }
  const horaire = horairesDuJour(configuration, jour);
  if (!horaire) {
    return [];
  }
  const fin = enMinutes(horaire.fermeture);
  const creneaux: string[] = [];
  for (
    let debut = enMinutes(horaire.ouverture);
    debut + prestation.dureeMinutes <= fin;
    debut += PAS_MINUTES
  ) {
    creneaux.push(enHeure(debut));
  }
  return creneaux;
}
