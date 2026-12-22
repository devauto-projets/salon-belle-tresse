export interface Creneau {
  id: string;
  libre: boolean;
}

export interface RendezVous {
  id: string;
  creneauId: string;
  debut: Date;
}

export interface ResultatAnnulation {
  annule: boolean;
  creneaux: Creneau[];
}

function debutDeJournee(date: Date): number {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
}

/** L'annulation est possible jusqu'à la veille du rendez-vous (minuit compris). */
export function peutAnnuler(rendezVous: RendezVous, maintenant: Date): boolean {
  return debutDeJournee(maintenant) < debutDeJournee(rendezVous.debut);
}

/** Libère le créneau du rendez-vous si l'annulation est permise, sans modifier la liste d'origine. */
export function annulerRendezVous(
  creneaux: Creneau[],
  rendezVous: RendezVous,
  maintenant: Date,
): ResultatAnnulation {
  if (!peutAnnuler(rendezVous, maintenant)) {
    return { annule: false, creneaux: creneaux.map((c) => ({ ...c })) };
  }
  return {
    annule: true,
    creneaux: creneaux.map((c) =>
      c.id === rendezVous.creneauId ? { ...c, libre: true } : { ...c },
    ),
  };
}
