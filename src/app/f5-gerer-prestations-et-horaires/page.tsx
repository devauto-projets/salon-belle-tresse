import { GestionSalonFormulaire } from '../../gestion-salon-formulaire';
import { textesGestionSalon } from '../../textes-gestion-salon';

export default function Page() {
  return (
    <main id="contenu" className="contenu">
      <h1>{textesGestionSalon.titre}</h1>
      <GestionSalonFormulaire />
    </main>
  );
}
