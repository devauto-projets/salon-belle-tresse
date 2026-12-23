import { messageRappel } from './textes-rappel';

export interface RendezVous {
  id: string;
  telephone: string;
  debut: Date;
}

export interface SmsRappel {
  rendezVousId: string;
  telephone: string;
  message: string;
}

const HEURE_RAPPEL = 18;

function estDemain(debut: Date, maintenant: Date): boolean {
  const demain = new Date(
    maintenant.getFullYear(),
    maintenant.getMonth(),
    maintenant.getDate() + 1,
  );
  return (
    debut.getFullYear() === demain.getFullYear() &&
    debut.getMonth() === demain.getMonth() &&
    debut.getDate() === demain.getDate()
  );
}

function formaterHeure(date: Date): string {
  const heures = String(date.getHours());
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return heures + ' h ' + minutes;
}

/** Les SMS de rappel à envoyer : à partir de 18 h, pour les rendez-vous du lendemain. */
export function rappelsAEnvoyer(rendezVous: RendezVous[], maintenant: Date): SmsRappel[] {
  if (maintenant.getHours() < HEURE_RAPPEL) {
    return [];
  }
  return rendezVous
    .filter((rdv) => estDemain(rdv.debut, maintenant))
    .map((rdv) => ({
      rendezVousId: rdv.id,
      telephone: rdv.telephone,
      message: messageRappel(formaterHeure(rdv.debut)),
    }));
}
