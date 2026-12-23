'use client';

import { useState } from 'react';
import type { SubmitEvent } from 'react';
import { confirmerApresAcompte } from './acompte';
import type { RendezVousAcompte } from './acompte';
import { textesAcompte } from './textes-acompte';

const RENDEZ_VOUS_INITIAL: RendezVousAcompte = { dureeMinutes: 240, statut: 'en_attente_acompte' };

export function FormulaireAcompte() {
  const [rendezVous, setRendezVous] = useState(RENDEZ_VOUS_INITIAL);
  const [operateur, setOperateur] = useState('orange');
  const [numero, setNumero] = useState('');
  const [montant, setMontant] = useState('5000');
  const [erreur, setErreur] = useState('');

  function payer(evenement: SubmitEvent<HTMLFormElement>) {
    evenement.preventDefault();
    const resultat = confirmerApresAcompte(rendezVous, {
      operateur,
      numero,
      montantFcfa: Number(montant),
    });
    if (resultat.ok) {
      setErreur('');
      setRendezVous(resultat.rendezVous);
    } else {
      setErreur(resultat.erreur);
    }
  }

  if (rendezVous.statut === 'confirme') {
    return <p role="status">{textesAcompte.confirmation}</p>;
  }

  return (
    <form onSubmit={payer}>
      <p>{textesAcompte.resume}</p>
      <p>
        <label htmlFor="operateur">{textesAcompte.champOperateur}</label>
        <select
          id="operateur"
          value={operateur}
          onChange={(e) => {
            setOperateur(e.target.value);
          }}
        >
          {textesAcompte.operateurs.map((o) => (
            <option key={o.valeur} value={o.valeur}>
              {o.libelle}
            </option>
          ))}
        </select>
      </p>
      <p>
        <label htmlFor="numero">{textesAcompte.champNumero}</label>
        <input
          id="numero"
          type="tel"
          autoComplete="tel"
          value={numero}
          onChange={(e) => {
            setNumero(e.target.value);
          }}
        />
      </p>
      <p>
        <label htmlFor="montant">{textesAcompte.champMontant}</label>
        <input
          id="montant"
          type="number"
          min="1"
          value={montant}
          onChange={(e) => {
            setMontant(e.target.value);
          }}
        />
      </p>
      {erreur !== '' && <p role="alert">{erreur}</p>}
      <button type="submit">{textesAcompte.payer}</button>
    </form>
  );
}
