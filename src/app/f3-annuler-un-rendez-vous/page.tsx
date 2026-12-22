import { textesAnnulation } from '../../textes-annulation';

export default function PageAnnulation() {
  return (
    <main id="contenu" className="contenu">
      <h1>{textesAnnulation.titre}</h1>
      <p className="accroche">{textesAnnulation.introduction}</p>
      <p>{textesAnnulation.regle}</p>
    </main>
  );
}
