'use client';

import { useState } from 'react';
import { annulerRendezVous } from './annulation';
import type { Creneau, RendezVous } from './annulation';
import { PROJET } from './projet';
import { textesAnnulation } from './textes-annulation';

function rendezVousDemain(): RendezVous {
  const maintenant = new Date();
  return {
    id: 'rdv-1',
    creneauId: 'creneau-1',
    debut: new Date(
      maintenant.getFullYear(),
      maintenant.getMonth(),
      maintenant.getDate() + 1,
      10,
      0,
    ),
  };
}

export function AnnulationRendezVous() {
  const textes = textesAnnulation(PROJET.apparence.tutoiement);
  const [rendezVous] = useState<RendezVous>(rendezVousDemain);
  const [creneaux, setCreneaux] = useState<Creneau[]>([{ id: 'creneau-1', libre: false }]);
  const [message, setMessage] = useState('');
  const libere = creneaux.some((c) => c.id === rendezVous.creneauId && c.libre);

  function annuler() {
    const resultat = annulerRendezVous(creneaux, rendezVous, new Date());
    setCreneaux(resultat.creneaux);
    setMessage(resultat.annule ? textes.reussite : textes.refus);
  }

  return (
    <section>
      <p>{textes.rendezVous}</p>
      <button type="button" onClick={annuler} disabled={libere}>
        {textes.bouton}
      </button>
      <p role="status">{message}</p>
    </section>
  );
}
