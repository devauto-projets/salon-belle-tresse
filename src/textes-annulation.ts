export interface TextesAnnulation {
  titre: string;
  rendezVous: string;
  bouton: string;
  reussite: string;
  refus: string;
}

export function textesAnnulation(tutoiement: boolean): TextesAnnulation {
  return {
    titre: 'Annuler un rendez-vous',
    rendezVous: tutoiement
      ? 'Ton rendez-vous : demain à 10 h.'
      : 'Votre rendez-vous : demain à 10 h.',
    bouton: tutoiement ? 'Annuler mon rendez-vous' : 'Annuler mon rendez-vous',
    reussite: 'Le rendez-vous est annulé et le créneau est libéré.',
    refus: "L'annulation n'est plus possible : elle se fait jusqu'à la veille du rendez-vous.",
  };
}
