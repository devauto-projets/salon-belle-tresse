'use client';

import { useState, type FormEvent } from 'react';
import {
  ajouterPrestation,
  bloquerJour,
  changerHoraires,
  horairesDuJour,
  JOURS,
  type ConfigurationSalon,
} from './gestion-salon';
import { textesGestionSalon as textes } from './textes-gestion-salon';

const HORAIRE_PAR_DEFAUT = { ouverture: '09:00', fermeture: '12:00' };

const DEPART: ConfigurationSalon = {
  prestations: [{ id: 'prestation-1', nom: 'Coupe', dureeMinutes: 30 }],
  horaires: {
    lundi: HORAIRE_PAR_DEFAUT,
    mardi: HORAIRE_PAR_DEFAUT,
    mercredi: HORAIRE_PAR_DEFAUT,
    jeudi: HORAIRE_PAR_DEFAUT,
    vendredi: HORAIRE_PAR_DEFAUT,
    samedi: null,
    dimanche: null,
  },
  joursBloques: [],
};

export function GestionSalon() {
  const [configuration, setConfiguration] = useState<ConfigurationSalon>(DEPART);
  const [nom, setNom] = useState('');
  const [duree, setDuree] = useState('30');
  const [date, setDate] = useState('');

  function soumettrePrestation(evenement: FormEvent) {
    evenement.preventDefault();
    const dureeMinutes = Number(duree);
    if (nom.trim() === '' || !Number.isFinite(dureeMinutes) || dureeMinutes <= 0) {
      return;
    }
    const id = `prestation-${String(configuration.prestations.length + 1)}`;
    setConfiguration(ajouterPrestation(configuration, { id, nom: nom.trim(), dureeMinutes }));
    setNom('');
  }

  function soumettreBlocage(evenement: FormEvent) {
    evenement.preventDefault();
    if (date === '') {
      return;
    }
    setConfiguration(bloquerJour(configuration, date));
    setDate('');
  }

  return (
    <main id="contenu" className="contenu">
      <h1>{textes.titre}</h1>

      <section aria-labelledby="titre-prestations">
        <h2 id="titre-prestations">{textes.prestations}</h2>
        <ul>
          {configuration.prestations.map((prestation) => (
            <li key={prestation.id}>
              {prestation.nom} : {prestation.dureeMinutes} {textes.minutes}
            </li>
          ))}
        </ul>
        <form onSubmit={soumettrePrestation}>
          <label htmlFor="nom-prestation">
            {textes.nomPrestation}
            <input
              id="nom-prestation"
              type="text"
              value={nom}
              onChange={(e) => {
                setNom(e.target.value);
              }}
            />
          </label>
          <label htmlFor="duree-prestation">
            {textes.dureePrestation}
            <input
              id="duree-prestation"
              type="number"
              min="5"
              step="5"
              value={duree}
              onChange={(e) => {
                setDuree(e.target.value);
              }}
            />
          </label>
          <button type="submit">{textes.ajouterPrestation}</button>
        </form>
      </section>

      <section aria-labelledby="titre-horaires">
        <h2 id="titre-horaires">{textes.horaires}</h2>
        {JOURS.map((jour) => {
          const horaire = horairesDuJour(configuration, jour);
          return (
            <fieldset key={jour}>
              <legend>{jour}</legend>
              <label htmlFor={`ouvert-${jour}`}>
                <input
                  id={`ouvert-${jour}`}
                  type="checkbox"
                  checked={horaire !== null}
                  onChange={(e) => {
                    setConfiguration(
                      changerHoraires(
                        configuration,
                        jour,
                        e.target.checked ? HORAIRE_PAR_DEFAUT : null,
                      ),
                    );
                  }}
                />
                {textes.ouvert} {jour}
              </label>
              {horaire ? (
                <>
                  <label htmlFor={`ouverture-${jour}`}>
                    {jour} : {textes.ouverture}
                    <input
                      id={`ouverture-${jour}`}
                      type="time"
                      value={horaire.ouverture}
                      onChange={(e) => {
                        setConfiguration(
                          changerHoraires(configuration, jour, {
                            ...horaire,
                            ouverture: e.target.value,
                          }),
                        );
                      }}
                    />
                  </label>
                  <label htmlFor={`fermeture-${jour}`}>
                    {jour} : {textes.fermeture}
                    <input
                      id={`fermeture-${jour}`}
                      type="time"
                      value={horaire.fermeture}
                      onChange={(e) => {
                        setConfiguration(
                          changerHoraires(configuration, jour, {
                            ...horaire,
                            fermeture: e.target.value,
                          }),
                        );
                      }}
                    />
                  </label>
                </>
              ) : null}
            </fieldset>
          );
        })}
      </section>

      <section aria-labelledby="titre-bloques">
        <h2 id="titre-bloques">{textes.joursBloques}</h2>
        <form onSubmit={soumettreBlocage}>
          <label htmlFor="date-a-bloquer">
            {textes.dateABloquer}
            <input
              id="date-a-bloquer"
              type="date"
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
              }}
            />
          </label>
          <button type="submit">{textes.bloquer}</button>
        </form>
        {configuration.joursBloques.length === 0 ? (
          <p>{textes.aucunJourBloque}</p>
        ) : (
          <ul>
            {configuration.joursBloques.map((jourBloque) => (
              <li key={jourBloque}>{jourBloque}</li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
