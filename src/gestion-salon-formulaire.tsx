'use client';

import { useState } from 'react';
import type { SyntheticEvent } from 'react';
import {
  ajouterPrestation,
  bloquerJour,
  creerSalon,
  debloquerJour,
  jourDepuis,
  JOURS,
  modifierHoraires,
} from './gestion-salon';
import type { Jour } from './gestion-salon';
import { textesGestionSalon as textes } from './textes-gestion-salon';

export function GestionSalonFormulaire() {
  const [salon, setSalon] = useState(creerSalon);
  const [nom, setNom] = useState('');
  const [duree, setDuree] = useState('30');
  const [jourHoraires, setJourHoraires] = useState<Jour>('lundi');
  const [ouverture, setOuverture] = useState('09:00');
  const [fermeture, setFermeture] = useState('18:00');
  const [jourBloque, setJourBloque] = useState<Jour>('lundi');
  const [message, setMessage] = useState('');

  function soumettrePrestation(evenement: SyntheticEvent<HTMLFormElement>) {
    evenement.preventDefault();
    const dureeMinutes = Number(duree);
    if (nom.trim() === '' || !Number.isFinite(dureeMinutes) || dureeMinutes <= 0) {
      setMessage(textes.prestationInvalide);
      return;
    }
    setSalon(ajouterPrestation(salon, { nom: nom.trim(), dureeMinutes }));
    setNom('');
    setMessage(textes.prestationAjoutee);
  }

  function soumettreHoraires(evenement: SyntheticEvent<HTMLFormElement>) {
    evenement.preventDefault();
    if (fermeture <= ouverture) {
      setMessage(textes.horairesInvalides);
      return;
    }
    setSalon(modifierHoraires(salon, jourHoraires, { ouverture, fermeture }));
    setMessage(textes.horairesChanges);
  }

  function soumettreBlocage(evenement: SyntheticEvent<HTMLFormElement>) {
    evenement.preventDefault();
    setSalon(bloquerJour(salon, jourBloque));
    setMessage(textes.jourBloque);
  }

  return (
    <div>
      <p role="status">{message}</p>

      <section aria-labelledby="titre-prestations">
        <h2 id="titre-prestations">{textes.prestations}</h2>
        <ul>
          {salon.prestations.map((prestation) => (
            <li key={prestation.nom}>
              {prestation.nom} ({prestation.dureeMinutes} min)
            </li>
          ))}
        </ul>
        <form onSubmit={soumettrePrestation}>
          <label htmlFor="nom-prestation">{textes.nomPrestation}</label>
          <input
            id="nom-prestation"
            type="text"
            value={nom}
            onChange={(e) => {
              setNom(e.target.value);
            }}
          />
          <label htmlFor="duree-prestation">{textes.dureePrestation}</label>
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
          <button type="submit">{textes.ajouterPrestation}</button>
        </form>
      </section>

      <section aria-labelledby="titre-horaires">
        <h2 id="titre-horaires">{textes.horaires}</h2>
        <form onSubmit={soumettreHoraires}>
          <label htmlFor="jour-horaires">{textes.jour}</label>
          <select
            id="jour-horaires"
            value={jourHoraires}
            onChange={(e) => {
              const jour = jourDepuis(e.target.value);
              if (jour !== undefined) {
                setJourHoraires(jour);
              }
            }}
          >
            {JOURS.map((jour) => (
              <option key={jour} value={jour}>
                {jour}
              </option>
            ))}
          </select>
          <label htmlFor="ouverture">{textes.ouverture}</label>
          <input
            id="ouverture"
            type="time"
            value={ouverture}
            onChange={(e) => {
              setOuverture(e.target.value);
            }}
          />
          <label htmlFor="fermeture">{textes.fermeture}</label>
          <input
            id="fermeture"
            type="time"
            value={fermeture}
            onChange={(e) => {
              setFermeture(e.target.value);
            }}
          />
          <button type="submit">{textes.changerHoraires}</button>
        </form>
      </section>

      <section aria-labelledby="titre-blocage">
        <h2 id="titre-blocage">{textes.blocage}</h2>
        <form onSubmit={soumettreBlocage}>
          <label htmlFor="jour-bloque">{textes.jourABloquer}</label>
          <select
            id="jour-bloque"
            value={jourBloque}
            onChange={(e) => {
              const jour = jourDepuis(e.target.value);
              if (jour !== undefined) {
                setJourBloque(jour);
              }
            }}
          >
            {JOURS.map((jour) => (
              <option key={jour} value={jour}>
                {jour}
              </option>
            ))}
          </select>
          <button type="submit">{textes.bloquer}</button>
        </form>
      </section>

      <section aria-labelledby="titre-etat">
        <h2 id="titre-etat">{textes.etatSalon}</h2>
        <ul>
          {salon.horaires.map((horaire) => {
            const bloque = salon.joursBloques.includes(horaire.jour);
            return (
              <li key={horaire.jour}>
                {horaire.jour} :{' '}
                {bloque ? textes.ferme : `${horaire.ouverture} - ${horaire.fermeture}`}
                {bloque ? (
                  <button
                    type="button"
                    onClick={() => {
                      setSalon(debloquerJour(salon, horaire.jour));
                    }}
                  >
                    {textes.debloquer} {horaire.jour}
                  </button>
                ) : null}
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
