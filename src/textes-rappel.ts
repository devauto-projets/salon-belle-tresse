/** Message du SMS de rappel envoyé la veille du rendez-vous. */
export function messageRappel(heure: string): string {
  return 'Rappel : vous avez rendez-vous demain à ' + heure + '. À bientôt !';
}
