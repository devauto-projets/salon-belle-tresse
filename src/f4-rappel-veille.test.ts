import { describe, expect, it } from 'vitest';
import { rappelsAEnvoyer } from './rappels';
import type { RendezVous } from './rappels';

const rendezVousDemain: RendezVous = {
  id: 'rdv-1',
  telephone: '+33612345678',
  debut: new Date(2025, 5, 11, 10, 0, 0),
};

describe('F4 : recevoir un rappel la veille', () => {
  it('étant donné un rendez-vous demain, quand il est 18 h, alors un SMS de rappel est prévu pour la cliente', () => {
    const maintenant = new Date(2025, 5, 10, 18, 0, 0);
    const sms = rappelsAEnvoyer([rendezVousDemain], maintenant);
    expect(sms).toHaveLength(1);
    expect(sms[0]?.telephone).toBe('+33612345678');
    expect(sms[0]?.rendezVousId).toBe('rdv-1');
    expect(sms[0]?.message.length).toBeGreaterThan(0);
  });

  it('étant donné un rendez-vous demain, quand il est 18 h, alors le message mentionne l’heure du rendez-vous', () => {
    const maintenant = new Date(2025, 5, 10, 18, 0, 0);
    const sms = rappelsAEnvoyer([rendezVousDemain], maintenant);
    expect(sms[0]?.message).toMatch(/10\s?(h|:)\s?00?/);
  });

  it('étant donné un rendez-vous demain, quand il est 17 h 59, alors aucun SMS n’est envoyé', () => {
    const maintenant = new Date(2025, 5, 10, 17, 59, 0);
    expect(rappelsAEnvoyer([rendezVousDemain], maintenant)).toEqual([]);
  });

  it('étant donné un rendez-vous après-demain, quand il est 18 h, alors aucun SMS n’est envoyé', () => {
    const maintenant = new Date(2025, 5, 9, 18, 0, 0);
    expect(rappelsAEnvoyer([rendezVousDemain], maintenant)).toEqual([]);
  });

  it('étant donné un rendez-vous aujourd’hui, quand il est 18 h, alors aucun SMS n’est envoyé', () => {
    const aujourdhui: RendezVous = { ...rendezVousDemain, debut: new Date(2025, 5, 10, 19, 0, 0) };
    const maintenant = new Date(2025, 5, 10, 18, 0, 0);
    expect(rappelsAEnvoyer([aujourdhui], maintenant)).toEqual([]);
  });
});
