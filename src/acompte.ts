export const SEUIL_ACOMPTE_MINUTES = 180;

export const OPERATEURS = ['orange', 'mtn', 'moov', 'wave'];

export interface RendezVousAcompte {
  dureeMinutes: number;
  statut: 'en_attente_acompte' | 'confirme';
}

export interface PaiementMobileMoney {
  operateur: string;
  numero: string;
  montantFcfa: number;
}

export interface PaiementAccepte {
  ok: true;
  rendezVous: RendezVousAcompte;
}

export interface PaiementRefuse {
  ok: false;
  erreur: string;
}

export function exigeAcompte(dureeMinutes: number): boolean {
  return dureeMinutes > SEUIL_ACOMPTE_MINUTES;
}

export function confirmerApresAcompte(
  rendezVous: RendezVousAcompte,
  paiement: PaiementMobileMoney,
): PaiementAccepte | PaiementRefuse {
  if (!exigeAcompte(rendezVous.dureeMinutes)) {
    return { ok: false, erreur: 'Cette prestation ne demande pas d’acompte.' };
  }
  if (!OPERATEURS.includes(paiement.operateur)) {
    return { ok: false, erreur: 'Choisir un opérateur Mobile Money valide.' };
  }
  const numero = paiement.numero.replace(/\s/g, '');
  if (!/^\d{8,10}$/.test(numero)) {
    return { ok: false, erreur: 'Le numéro Mobile Money doit contenir de 8 à 10 chiffres.' };
  }
  if (!Number.isFinite(paiement.montantFcfa) || paiement.montantFcfa <= 0) {
    return { ok: false, erreur: 'Le montant de l’acompte doit être supérieur à zéro.' };
  }
  return { ok: true, rendezVous: { ...rendezVous, statut: 'confirme' } };
}
