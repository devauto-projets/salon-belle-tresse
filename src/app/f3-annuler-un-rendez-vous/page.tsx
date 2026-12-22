import { AnnulationRendezVous } from '../../annulation-rendez-vous';
import { PROJET } from '../../projet';
import { textesAnnulation } from '../../textes-annulation';

export default function Page() {
  const textes = textesAnnulation(PROJET.apparence.tutoiement);
  return (
    <main id="contenu" className="contenu">
      <h1>{textes.titre}</h1>
      <AnnulationRendezVous />
    </main>
  );
}
