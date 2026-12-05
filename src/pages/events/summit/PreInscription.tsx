import { useEffect, useId, useState, type FormEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { TFunction } from 'i18next';
import { useTranslation } from 'react-i18next';
import { Mail, MessageCircle } from 'lucide-react';
import { CONTACT } from '../../../config/contact';
import { richText } from '../../../lib/richText';
import { buildDraft, mailtoHref, whatsappHref } from '../../../lib/contactDraft';
import { emailError, focusFirstError, phoneError, requiredError } from '../../../lib/formValidation';
import { CHECK_LABEL_CLASS, CHECKBOX_CLASS, FIELD_CLASS, FieldError, LABEL_CLASS, fieldErrorId } from '../../../components/wahhf/FormField';
import { Lines } from '../ui';

const PROFILS = ['ingenieur', 'industriel', 'startup', 'artisan', 'etudiant', 'juriste', 'institution', 'autre'] as const;
const INTERETS = ['pass', 'ateliers', 'jour3', 'clinique', 'pitch', 'b2b'] as const;

type Cle = 'nom' | 'email' | 'whatsapp' | 'pays' | 'profil' | 'consentement';
const ORDRE: readonly Cle[] = ['nom', 'email', 'whatsapp', 'pays', 'profil', 'consentement'];
type Valeurs = { nom: string; email: string; whatsapp: string; pays: string; profil: string; consentement: boolean };
const VIDE: Valeurs = { nom: '', email: '', whatsapp: '', pays: '', profil: '', consentement: false };

/**
 * Lot 15 : le même formulaire pour « Être prévenu » de SolarBox. Par défaut, celui du Summit (rien ne change pour lui) ;
 * ns : l'espace de textes (« summit » ou « solarbox » : <ns>.preinscription.*, <ns>.nouvelOnglet) ; id : l'ancre de la
 * section ; profils : la liste « Vous êtes » ; interets : null, pas de cases « Ce qui vous intéresse » ; pays : false,
 * pas de champ Pays.
 */
export interface PreInscriptionOptions {
  ns?: 'summit' | 'solarbox';
  id?: string;
  profils?: readonly string[];
  interets?: readonly string[] | null;
  pays?: boolean;
}

function verifierChamp(cle: Cle, v: Valeurs, t: TFunction, ns: string, avecPays: boolean): string | undefined {
  const e = (k: string) => t(`${ns}.preinscription.erreurs.${k}`);
  switch (cle) {
    case 'nom':
      return requiredError(v.nom, e('nom'));
    case 'email':
      return emailError(v.email);
    case 'whatsapp':
      return v.whatsapp.trim() ? phoneError(v.whatsapp) : undefined;
    case 'pays':
      return avecPays ? requiredError(v.pays, e('pays')) : undefined;
    case 'profil':
      return requiredError(v.profil, e('profil'));
    case 'consentement':
      return v.consentement ? undefined : e('consentement');
  }
}

/** Champ : libellé, aide reliée, champ, erreur reliée (aria-describedby) */
function Champ({
  id,
  label,
  aide,
  erreur,
  className,
  children,
}: {
  id: string;
  label: string;
  aide?: string;
  erreur?: string;
  className?: string;
  children: (a11y: { id: string; 'aria-invalid'?: true; 'aria-describedby'?: string }) => ReactNode;
}) {
  const decrit = [aide && `${id}-aide`, erreur && fieldErrorId(id)].filter(Boolean).join(' ');
  return (
    <div className={className}>
      <label htmlFor={id} className={LABEL_CLASS}>
        {label}
      </label>
      {aide && (
        <p id={`${id}-aide`} className="sm-champ-aide">
          {aide}
        </p>
      )}
      {children({ id, 'aria-invalid': erreur ? true : undefined, 'aria-describedby': decrit || undefined })}
      <FieldError id={fieldErrorId(id)} message={erreur} />
    </div>
  );
}

/**
 * Pré-inscription (sur brume, la mise en page de la FAQ de Road to Europe : texte à gauche, carte à droite) : nom, e-mail, WhatsApp, pays, profil, intérêts, consentement, champ piège. Le site n'a
 * pas de serveur d'envoi (comme le formulaire de Contact) : jamais de faux succès. « Envoyer ma pré-inscription par
 * WhatsApp » ouvre WhatsApp avec le message déjà écrit ; « Envoyer par e-mail » ouvre la messagerie. Le cadre qui
 * s'affiche dit que la pré-inscription est prête, et qu'elle ne parvient qu'une fois envoyée.
 */
export default function PreInscription({
  ns = 'summit',
  id = 'preinscription',
  profils = PROFILS,
  interets: listeInterets = INTERETS,
  pays: avecPays = true,
}: PreInscriptionOptions = {}) {
  const { t, i18n } = useTranslation();
  const p = (cle: string, options?: Record<string, unknown>) => t(`${ns}.preinscription.${cle}`, options);
  const verifier = (cle: Cle, v: Valeurs, tr: TFunction) => verifierChamp(cle, v, tr, ns, avecPays);
  const ordre = avecPays ? ORDRE : ORDRE.filter((cle) => cle !== 'pays');
  const uid = useId();
  const idDe = (cle: Cle) => `sm-${cle}-${uid}`;
  const [valeurs, setValeurs] = useState<Valeurs>(VIDE);
  const [interets, setInterets] = useState<string[]>([]);
  const [erreurs, setErreurs] = useState<Partial<Record<Cle, string>>>({});
  const [pot, setPot] = useState('');
  const [canal, setCanal] = useState<'whatsapp' | 'email' | null>(null);

  const changer = <K extends keyof Valeurs>(cle: K, valeur: Valeurs[K]) => {
    const suivantes = { ...valeurs, [cle]: valeur };
    setValeurs(suivantes);
    if (erreurs[cle]) setErreurs((prev) => ({ ...prev, [cle]: verifier(cle, suivantes, t) }));
  };
  const quitter = (cle: Cle) => {
    const valeur = valeurs[cle];
    if (typeof valeur === 'string' && valeur.trim()) setErreurs((prev) => ({ ...prev, [cle]: verifier(cle, valeurs, t) }));
  };
  // Changement de langue : les erreurs déjà affichées passent dans la nouvelle langue
  useEffect(() => {
    setErreurs((prev) => {
      const next: Partial<Record<Cle, string>> = {};
      for (const cle of Object.keys(prev) as Cle[]) next[cle] = prev[cle] && verifier(cle, valeurs, t);
      return next;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i18n.language]);

  const brouillon = buildDraft(
    p('draft.subject', { nom: valeurs.nom.trim() }),
    p('draft.intro'),
    [
      [p('draft.nom'), valeurs.nom],
      [p('draft.email'), valeurs.email],
      [p('draft.whatsapp'), valeurs.whatsapp],
      ...(avecPays ? ([[p('draft.pays'), valeurs.pays]] as [string, string][]) : []),
      [p('draft.profil'), valeurs.profil && p(`profils.${valeurs.profil}`)],
      ...(listeInterets ? ([[p('draft.interets'), interets.map((i) => p(`interetsListe.${i}`)).join(', ')]] as [string, string][]) : []),
    ],
    p('draft.consent')
  );

  const envoyer = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trouvees: Partial<Record<Cle, string>> = {};
    for (const cle of ordre) trouvees[cle] = verifier(cle, valeurs, t);
    setErreurs(trouvees);
    if (focusFirstError(ordre, trouvees, idDe)) {
      setCanal(null);
      return;
    }
    // Champ piège rempli : un robot. Rien ne s'ouvre, rien ne s'affiche.
    if (pot) return;
    const choix = (event.nativeEvent as SubmitEvent).submitter?.getAttribute('value') === 'email' ? 'email' : 'whatsapp';
    if (choix === 'whatsapp') window.open(whatsappHref(brouillon), '_blank', 'noopener,noreferrer');
    else window.location.href = mailtoHref(brouillon);
    setCanal(choix);
  };

  const basculerInteret = (i: string, coche: boolean) =>
    setInterets((prev) => (coche ? [...prev, i] : prev.filter((x) => x !== i)));

  return (
    <section id={id} className="ev-section scroll-mt-24" aria-labelledby={`sm-${id}`}>
      <div className="ev-container ev-faq">
        <div className="grid justify-items-start gap-5" data-reveal="ev">
          <p className="ev-eyebrow">{p('surtitre')}</p>
          <h2 id={`sm-${id}`} className="ev-h2">
            <Lines text={p('titre')} />
          </h2>
          <p className="ev-lead">{p('intro')}</p>
        </div>
        <div className="ev-carte sm-formulaire-carte" data-reveal="ev">
          <p className="sm-champ-aide">{p('obligatoires')}</p>
          <form onSubmit={envoyer} noValidate className="sm-formulaire">
            <div className="sm-champs">
              <Champ id={idDe('nom')} label={p('nom')} erreur={erreurs.nom}>
                {(a11y) => (
                  <input
                    {...a11y}
                    type="text"
                    autoComplete="name"
                    maxLength={100}
                    value={valeurs.nom}
                    onChange={(e) => changer('nom', e.target.value)}
                    onBlur={() => quitter('nom')}
                    className={FIELD_CLASS}
                  />
                )}
              </Champ>
              <Champ id={idDe('email')} label={p('email')} erreur={erreurs.email}>
                {(a11y) => (
                  <input
                    {...a11y}
                    type="email"
                    autoComplete="email"
                    autoCapitalize="none"
                    spellCheck={false}
                    maxLength={254}
                    value={valeurs.email}
                    onChange={(e) => changer('email', e.target.value)}
                    onBlur={() => quitter('email')}
                    className={FIELD_CLASS}
                  />
                )}
              </Champ>
              <Champ id={idDe('whatsapp')} label={p('whatsapp')} aide={p('whatsappAide')} erreur={erreurs.whatsapp} className="sm-champ-large">
                {(a11y) => (
                  <input
                    {...a11y}
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    maxLength={30}
                    value={valeurs.whatsapp}
                    onChange={(e) => changer('whatsapp', e.target.value)}
                    onBlur={() => quitter('whatsapp')}
                    className={FIELD_CLASS}
                  />
                )}
              </Champ>
              {avecPays && (
                <Champ id={idDe('pays')} label={p('pays')} erreur={erreurs.pays}>
                  {(a11y) => (
                    <input
                      {...a11y}
                      type="text"
                      autoComplete="country-name"
                      maxLength={60}
                      value={valeurs.pays}
                      onChange={(e) => changer('pays', e.target.value)}
                      onBlur={() => quitter('pays')}
                      className={FIELD_CLASS}
                    />
                  )}
                </Champ>
              )}
              <Champ id={idDe('profil')} label={p('profil')} erreur={erreurs.profil}>
                {(a11y) => (
                  <select {...a11y} value={valeurs.profil} onChange={(e) => changer('profil', e.target.value)} className={FIELD_CLASS}>
                    <option value="">{p('choisir')}</option>
                    {profils.map((profil) => (
                      <option key={profil} value={profil}>
                        {p(`profils.${profil}`)}
                      </option>
                    ))}
                  </select>
                )}
              </Champ>
            </div>

            {listeInterets && (
              <fieldset className="sm-interets">
                <legend className={LABEL_CLASS}>{p('interets')}</legend>
                <div className="sm-interets-liste">
                  {listeInterets.map((i) => (
                    <label key={i} className={CHECK_LABEL_CLASS}>
                      <input
                        type="checkbox"
                        checked={interets.includes(i)}
                        onChange={(e) => basculerInteret(i, e.target.checked)}
                        className={CHECKBOX_CLASS}
                      />
                      <span>{p(`interetsListe.${i}`)}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            )}

            {/* Champ piège : invisible et hors du parcours au clavier ; un robot le remplit, une personne jamais */}
            <div className="sm-pot" aria-hidden="true">
              <label>
                {p('pot')}
                <input type="text" name="site" tabIndex={-1} autoComplete="off" value={pot} onChange={(e) => setPot(e.target.value)} />
              </label>
            </div>

            <div>
              <label className={CHECK_LABEL_CLASS}>
                <input
                  id={idDe('consentement')}
                  type="checkbox"
                  checked={valeurs.consentement}
                  onChange={(e) => changer('consentement', e.target.checked)}
                  aria-invalid={erreurs.consentement ? true : undefined}
                  aria-describedby={erreurs.consentement ? fieldErrorId(idDe('consentement')) : undefined}
                  className={CHECKBOX_CLASS}
                />
                <span>
                  {richText(p('consentement'), {
                    lien: (texte) => (
                      <Link to="/confidentialite" target="_blank" rel="noopener" className="text-link underline underline-offset-4">
                        {texte}
                        <span className="sr-only"> {t(`${ns}.nouvelOnglet`)}</span>
                      </Link>
                    ),
                  })}
                </span>
              </label>
              <FieldError id={fieldErrorId(idDe('consentement'))} message={erreurs.consentement} />
            </div>

            <div className="sm-envoi">
              <div className="sm-envoi-boutons">
                <button type="submit" value="whatsapp" className="ev-btn ev-btn-nuit">
                  <MessageCircle aria-hidden="true" className="h-5 w-5" />
                  <span>{p('envoyerWhatsapp')}</span>
                </button>
                <button type="submit" value="email" className="ev-btn ev-btn-contour">
                  <Mail aria-hidden="true" className="h-5 w-5" />
                  <span>{p('envoyerEmail')}</span>
                </button>
              </div>
              <p className="sm-champ-aide">{p('note')}</p>
            </div>

            {/* Annonce polie : la pré-inscription est prête dans l'application choisie ; ce n'est pas un envoi */}
            <div role="status" className={canal ? 'sm-pret' : undefined}>
              {canal && (
                <>
                  <p className="sm-pret-titre">{p(`pret.${canal}`)}</p>
                  <p>{p('pret.envoyer')}</p>
                  <p>
                    {richText(p('pret.rien', { email: CONTACT.email }), {
                      whatsapp: (texte) => (
                        <a href={whatsappHref(brouillon)} target="_blank" rel="noopener noreferrer" className="text-link underline underline-offset-4">
                          {texte}
                          <span className="sr-only"> {t(`${ns}.nouvelOnglet`)}</span>
                        </a>
                      ),
                      mail: (texte) => (
                        <a href={mailtoHref(brouillon)} className="text-link underline underline-offset-4 break-all">
                          {texte}
                        </a>
                      ),
                    })}
                  </p>
                </>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
