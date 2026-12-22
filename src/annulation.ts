export type RendezVous = { id: string; debut: Date };

export type ResultatAnnulation = { annule: boolean; creneauxOccupes: string[] };

function debutDeJournee(date: Date): number {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
}

/** Un rendez-vous peut être annulé jusqu'à la veille (au plus tard à minuit la veille du jour du rendez-vous). */
export function peutEtreAnnule(rendezVous: RendezVous, maintenant: Date): boolean {
  return debutDeJournee(rendezVous.debut) > debutDeJournee(maintenant);
}

/** Annule le rendez-vous s'il est encore possible de le faire et libère son créneau. */
export function annulerRendezVous(
  rendezVous: RendezVous,
  creneauxOccupes: readonly string[],
  maintenant: Date,
): ResultatAnnulation {
  if (!peutEtreAnnule(rendezVous, maintenant)) {
    return { annule: false, creneauxOccupes: [...creneauxOccupes] };
  }
  return {
    annule: true,
    creneauxOccupes: creneauxOccupes.filter((id) => id !== rendezVous.id),
  };
}
