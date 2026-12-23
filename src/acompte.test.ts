import { describe, expect, it } from 'vitest';
import { confirmerApresAcompte, exigeAcompte } from './acompte';

const tressesLongues = { dureeMinutes: 240, statut: 'en_attente_acompte' } as const;
const paiementValide = { operateur: 'orange', numero: '0707070707', montantFcfa: 5000 };

describe('F2 : acompte des tresses longues', () => {
  it('exige un acompte pour une prestation de plus de trois heures seulement', () => {
    expect(exigeAcompte(181)).toBe(true);
    expect(exigeAcompte(240)).toBe(true);
    expect(exigeAcompte(180)).toBe(false);
    expect(exigeAcompte(60)).toBe(false);
  });

  it('étant donné des tresses longues, quand je paie l’acompte, alors le rendez-vous est confirmé', () => {
    const resultat = confirmerApresAcompte(tressesLongues, paiementValide);
    expect(resultat.ok).toBe(true);
    if (!resultat.ok) {
      throw new Error('Le paiement aurait dû être accepté');
    }
    expect(resultat.rendezVous.statut).toBe('confirme');
    expect(resultat.rendezVous.dureeMinutes).toBe(240);
  });

  it('refuse un numéro Mobile Money invalide : le rendez-vous reste en attente', () => {
    const resultat = confirmerApresAcompte(tressesLongues, { ...paiementValide, numero: 'abc' });
    expect(resultat.ok).toBe(false);
    if (resultat.ok) {
      throw new Error('Le paiement aurait dû être refusé');
    }
    expect(resultat.erreur).not.toBe('');
  });

  it('refuse un montant nul ou négatif', () => {
    expect(confirmerApresAcompte(tressesLongues, { ...paiementValide, montantFcfa: 0 }).ok).toBe(
      false,
    );
    expect(confirmerApresAcompte(tressesLongues, { ...paiementValide, montantFcfa: -10 }).ok).toBe(
      false,
    );
  });

  it('ne modifie pas le rendez-vous d’origine', () => {
    confirmerApresAcompte(tressesLongues, paiementValide);
    expect(tressesLongues.statut).toBe('en_attente_acompte');
  });

  it('ne demande aucun acompte pour une prestation courte', () => {
    const resultat = confirmerApresAcompte(
      { dureeMinutes: 90, statut: 'en_attente_acompte' },
      paiementValide,
    );
    expect(resultat.ok).toBe(false);
  });
});
