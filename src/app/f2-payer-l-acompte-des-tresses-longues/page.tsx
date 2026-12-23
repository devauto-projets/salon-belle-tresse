import { FormulaireAcompte } from '../../acompte-formulaire';
import { textesAcompte } from '../../textes-acompte';

export default function Page() {
  return (
    <main id="contenu" className="contenu">
      <h1>{textesAcompte.titre}</h1>
      <p>{textesAcompte.introduction}</p>
      <FormulaireAcompte />
    </main>
  );
}
