// screens_sim.jsx — Phase 2: Simulateur de documents (4 steps → résultats)
const { useState: useSimState } = React;

/* Shared shell for simulateur steps */
function SimShell({ step, total = 4, children, onBack, onNext, nextLabel = "Continuer", nextDisabled }) {
  return (
    <PageShell>
      <span className="pc-eyebrow">Préparation de l'inscription - Étape {step + 1} sur {total}</span>
      {children}
      <ActionsRow
        onBack={onBack}
        onNext={onNext}
        backLabel="Retour"
        nextLabel={step === total - 1 ? nextLabel : "Continuer"}
        dotsCount={total}
        dotsActive={step}
        nextDisabled={nextDisabled}
      />
    </PageShell>
  );
}

/* Étape 3 — Activité principale (dropdown) — liste selon accueil du public */
const ACT_OUI = [
  "Activité patrimoniale, historique ou touristique",
  "Bibliothèque ou médiathèque",
  "Centre culturel pluridisciplinaire",
  "Centre d'arts",
  "Centre de culture scientifique, technique et industrielle",
  "Centre socio-culturel",
  "Cinéma",
  "Conservatoire ou école d'arts",
  "Disquaire",
  "Festival",
  "Galerie d'art",
  "Librairie",
  "Magasin d'arts créatifs",
  "Magasin d'instruments de musique",
  "Magasin de distribution de produits culturels",
  "Maison d'édition",
  "Musée",
  "Office de tourisme",
  "Pratique ou enseignement artistique",
  "Salle de spectacles",
  "Autre",
];
const ACT_NON = [
  "Activité patrimoniale, historique ou touristique",
  "Cinéma itinérant",
  "Compagnie artistique",
  "Festival",
  "Maison d'édition",
  "Médiation culturelle",
  "Pratique ou enseignement artistique",
  "Presse ou média",
  "Radio ou streaming musical",
  "Service culturel de collectivité",
  "Société de production, tourneur ou label",
  "Télévision ou streaming vidéo",
  "Autre",
];
const activityOptions = (reception) => (reception === "non" ? ACT_NON : ACT_OUI).map((l) => ({ id: l, label: l }));

function SimActivity({ state, set, onBack, onNext }) {
  return (
    <SimShell step={2} onBack={onBack} onNext={onNext}>
      <PageHead title="Quelle est votre activité principale ?"
        sub="Ces informations nous permettent de personnaliser les étapes suivantes de votre inscription." subLg />
      <div className="pc-form">
        <Select label="Activité principale" required placeholder="Sélectionnez votre activité"
          options={activityOptions(state.reception)}
          value={state.activity} onChange={(id) => set({ activity: id })} />
      </div>
    </SimShell>
  );
}

/* Étape 1 — SIRET (text input) */
function SimSiret({ state, set, onBack, onNext }) {
  return (
    <SimShell step={0} onBack={onBack} onNext={onNext}>
      <PageHead title="Renseignez votre SIRET"
        sub="Le SIRET est un identifiant à 14 chiffres attribué à chaque structure. Vous le trouverez sur vos documents administratifs (avis de situation SIRENE, factures, contrats)." subLg />
      <div className="pc-form">
        <TextInput label="Numéro de SIRET" required placeholder="Ex : 418 166 096 00069"
          value={state.siret} onChange={(v) => set({ siret: v })} />
        <LinkRow iconLeft="external" tone="neutral">Vous ne connaissez pas votre SIRET ? Consultez l'Annuaire des Entreprises</LinkRow>
        <NoteCard title="Vous êtes un équipement d'une collectivité ou d'un établissement public ?">
          Renseignez le SIRET de la structure à laquelle vous êtes rattaché.
        </NoteCard>
      </div>
    </SimShell>
  );
}

/* Étape 2 — Accueil du public (radio) */
function SimReception({ state, set, onBack, onNext }) {
  return (
    <SimShell step={1} onBack={onBack} onNext={onNext}>
      <PageHead title="Accueil du public"
        sub="Votre réponse adapte la suite de votre inscription, notamment les informations d'adresse demandées." subLg />
      <div>
        <h2 className="pc-grouphead" style={{ marginBottom: 12 }}>Disposez-vous d'un lieu ouvert au public ?</h2>
        <div className="pc-choices">
          <Choice kind="radio" large mediumLabel label="Oui, j'ai un lieu fixe ouvert au public"
            desc="Le public se rend dans un local à ma disposition : salle, boutique, musée, cinéma…"
            selected={state.reception === "oui"} onToggle={() => set({ reception: "oui" })} />
          <Choice kind="radio" large mediumLabel label="Non, je n'ai pas de lieu fixe ouvert au public"
            desc="J'interviens en ligne, chez des tiers ou de façon ponctuelle : cinéma itinérant, spectacles…"
            selected={state.reception === "non"} onToggle={() => set({ reception: "non" })} />
        </div>
      </div>
    </SimShell>
  );
}

/* Étape 4 — Publics cibles (checkbox) */
const PUBLICS = [
  { id: "jeunes", label: "Les jeunes via l'application pass Culture" },
  { id: "scolaires", label: "Les groupes scolaires via ADAGE" },
];

function SimPublics({ state, set, onBack, onNext }) {
  const toggle = (id) => {
    const has = state.publics.includes(id);
    set({ publics: has ? state.publics.filter((p) => p !== id) : [...state.publics, id] });
  };
  return (
    <SimShell step={3} onBack={onBack} onNext={onNext} nextLabel="Continuer">
      <PageHead title="Quels publics souhaitez-vous cibler ?"
        sub="Selon votre réponse, nous vous orienterons vers le bon dispositif d'inscription." subLg />
      <div>
        <h2 className="pc-grouphead" style={{ marginBottom: 4 }}>Publics cibles</h2>
        <p className="pc-group__hint" style={{ margin: "0 0 12px" }}>Sélectionnez au moins une option</p>
        <div className="pc-choices">
          {PUBLICS.map((p) => (
            <Choice key={p.id} kind="checkbox" large mediumLabel label={p.label}
              selected={state.publics.includes(p.id)} onToggle={() => toggle(p.id)} />
          ))}
        </div>
      </div>
    </SimShell>
  );
}

/* Build the list of required justificatifs from the answers */
function buildJustifs(state) {
  const list = [
    { icon: "user", title: "Une pièce d'identité du représentant légal", desc: "Carte d'identité ou passeport en cours de validité.", required: true },
    { icon: "doc", title: "Un justificatif d'activité", desc: "Extrait Kbis, avis de situation SIRENE ou statuts de l'association.", required: true },
    { icon: "doc", title: "Une description détaillée de vos offres", desc: "Pour expliquer ce que vous souhaitez proposer aux jeunes.", required: false },
  ];
  if (state.reception === "oui") {
    list.push({ icon: "image", title: "Des photos de votre point de vente", desc: "Devanture et intérieur, pour vérifier l'accueil du public.", required: true });
  }
  if (state.publics.includes("scolaires")) {
    list.push({ icon: "school", title: "Un dossier de présentation pour ADAGE", desc: "Décrivant les activités proposées aux groupes scolaires.", required: true });
  }
  return list;
}

/* Justificatif library + dynamic rules for the résultats screen */
const JUSTIF = {
  siteweb: { t: "Un site internet ou page de réseau social", b: "Pour présenter votre activité" },
  desc:    { t: "Une description détaillée de vos offres", b: "Pour expliquer ce que vous souhaitez proposer" },
  casier:  { t: "Extrait de casier judiciaire (bulletin n°3)",
             b: <>Vous pouvez vous le procurer sur le <a className="pc-inlink" href="#" onClick={(e) => e.preventDefault()}>site du gouvernement.</a></> },
  cv:      { t: "CV ou portfolio", b: "Pour présenter vos expériences passées" },
  son:     { t: "Diplôme ou attestation dans les métiers du son", b: "Pour valider votre expertise technique" },
  grille:  { t: "Grille tarifaire", b: "Document listant le prix standard de vos prestations" },
  locaux:  { t: "Photos des locaux et du matériel", b: "Photos intérieures et extérieures avec le nom de l'enseigne visible" },
  pdv:     { t: "Photos du point de vente", b: "Inclure des rayons de livres et la devanture" },
};

const ACT_PDV = ["Librairie", "Disquaire", "Magasin d'arts créatifs", "Magasin d'instruments de musique", "Magasin de distribution de produits culturels", "Galerie d'art"];
const ACT_LIEU = ["Cinéma", "Salle de spectacles", "Musée", "Bibliothèque ou médiathèque", "Conservatoire ou école d'arts", "Centre d'arts", "Centre culturel pluridisciplinaire", "Centre de culture scientifique, technique et industrielle", "Centre socio-culturel", "Activité patrimoniale, historique ou touristique", "Office de tourisme"];
const ACT_PRESTA = ["Pratique ou enseignement artistique", "Compagnie artistique", "Médiation culturelle", "Cinéma itinérant", "Festival", "Service culturel de collectivité"];
const ACT_SON = ["Radio ou streaming musical", "Société de production, tourneur ou label"];
const ACT_MEDIA = ["Presse ou média", "Télévision ou streaming vidéo", "Maison d'édition"];

function buildResultats(state) {
  const a = state.activity;
  const scolaires = state.publics.includes("scolaires");
  const set = new Set(["siteweb", "desc"]); // toujours présents
  const yellow = [];
  if (scolaires) set.add("casier"); // casier judiciaire seulement si groupes scolaires
  if (ACT_PDV.includes(a)) { set.add("pdv"); yellow.push("Vous devez obligatoirement disposer d'un point de vente physique pour proposer vos offres sur le pass Culture."); }
  else if (ACT_LIEU.includes(a)) { set.add("locaux"); }
  if (ACT_PRESTA.includes(a)) { set.add("cv"); set.add("grille"); }
  if (ACT_SON.includes(a)) { set.add("son"); set.add("grille"); }
  if (ACT_MEDIA.includes(a)) { set.add("cv"); }
  if (!a || a === "Autre") yellow.push("Attention, seules certaines activités fixées par arrêté sont éligibles au pass Culture.");
  const ORDER = ["siteweb", "desc", "casier", "cv", "son", "grille", "locaux", "pdv"];
  return { items: ORDER.filter((k) => set.has(k)), yellow, adage: scolaires };
}

/* Documents page: same list as the simulateur résultats, minus the website
   (entered as a field on the page partenaire). Each entry carries upload config. */
function buildDocuments(state) {
  const { items } = buildResultats(state);
  const REQUIRED = { desc: false, casier: true, cv: true, son: true, grille: true, locaux: true, pdv: true };
  const CFG = {
    desc:   { formats: "PDF", max: 1 },
    casier: { formats: "PDF", max: 1 },
    cv:     { formats: "PDF", max: 1 },
    son:    { formats: "PDF", max: 1 },
    grille: { formats: "PDF", max: 1 },
    locaux: { formats: "PNG, JPEG", max: 3 },
    pdv:    { formats: "PNG, JPEG", max: 3 },
  };
  return items.filter((k) => k !== "siteweb").map((k) => ({
    key: k, title: JUSTIF[k].t, desc: JUSTIF[k].b,
    required: REQUIRED[k], formats: CFG[k].formats, max: CFG[k].max,
  }));
}

/* /inscription/preparation/résultats */
function ResultatsScreen({ state, onBack, onContinue, onEmail }) {
  const { items, yellow, adage } = buildResultats(state);
  return (
    <PageShell>
      <PageHead title="Voici les justificatifs à préparer pour votre inscription"
        sub="Notre équipe vous contactera par email pour vous demander ces justificatifs après validation de votre inscription." subLg />
      <div className="pc-stepcards">
        {items.map((key, i) => (
          <div className="pc-stepcard" key={key}>
            <span className="pc-stepcard__num">{i + 1}</span>
            <div>
              <h3 className="pc-stepcard__h">{JUSTIF[key].t}</h3>
              <p className="pc-stepcard__b">{JUSTIF[key].b}</p>
            </div>
          </div>
        ))}
      </div>

      {yellow.map((msg, i) => (
        <NoteCard key={i} tone="warning">{msg}</NoteCard>
      ))}

      {adage && (
        <NoteCard title="En plus de ces éléments, il vous sera demandé lors de votre dépôt de dossier ADAGE :">
          <ul className="pc-note__list">
            <li>Un descriptif de votre projet professionnel artistique et culturel</li>
            <li>Vos motivations à proposer des offres aux groupes scolaires</li>
          </ul>
        </NoteCard>
      )}

      <div className="pc-actions">
        <Button variant="secondary" onClick={onBack}>Retour</Button>
        <span />
        <Button variant="primary" onClick={onContinue}>Continuer</Button>
      </div>

      <button type="button" className="pc-login" style={{ alignSelf: "center" }} onClick={onEmail}>
        <span className="pc-login__txt">Vous souhaitez vous inscrire plus tard ?</span>
        <span className="pc-login__cta">
          <span className="pc-login__circle"><Icon name="arrowRight" size={16} strokeWidth={2.5} /></span>
          Recevoir la liste par email
        </span>
      </button>
    </PageShell>
  );
}

/* /inscription/preparation/résultats — recevoir par email (saisie) */
function EmailJustifsScreen({ onBack, onSend }) {
  const [email, setEmail] = useSimState("");
  return (
    <PageShell>
      <PageHead title="Recevez votre liste de justificatifs par email"
        sub="Retrouvez la liste de vos justificatifs et reprenez votre inscription à tout moment depuis votre boîte mail." subLg />
      <div className="pc-field">
        <span className="pc-field__label" style={{ fontSize: 19, fontWeight: 700 }}>Adresse email</span>
        <div className="pc-field__top" style={{ marginTop: 4 }}>
          <span className="pc-field__hint">Format : email@exemple.com</span>
          <span className="pc-field__oblig">Obligatoire</span>
        </div>
        <div className="pc-input" style={{ padding: "12px 16px" }}>
          <input value={email} placeholder="" onChange={(e) => setEmail(e.target.value)} />
        </div>
      </div>
      <div className="pc-actions">
        <Button variant="secondary" onClick={onBack}>Retour</Button>
        <span />
        <Button variant="primary" onClick={onSend}>Recevoir la liste</Button>
      </div>
    </PageShell>
  );
}

/* /inscription/preparation/résultats — c'est envoyé */
function EmailEnvoyeScreen({ onBack }) {
  return (
    <PageShell>
      <PageHead title="C'est envoyé !"
        sub="Votre liste personnalisée a bien été envoyée. Préparez sereinement vos justificatifs et reprenez votre inscription quand vous le souhaitez, en cliquant sur le lien inclus dans l'email." subLg />
      <div className="pc-actions">
        <Button variant="secondary" onClick={onBack}>Retour à l'inscription</Button>
        <span />
        <span />
      </div>
    </PageShell>
  );
}

Object.assign(window, { SimSiret, SimActivity, SimReception, SimPublics, ResultatsScreen, EmailJustifsScreen, EmailEnvoyeScreen, activityOptions, buildJustifs, buildResultats, buildDocuments });
