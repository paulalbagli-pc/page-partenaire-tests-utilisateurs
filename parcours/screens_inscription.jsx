// screens_inscription.jsx — Phase 3: Inscription (5 steps) + /onboarding
const { useState: useInsState } = React;

const INS_STEPS = ["Votre compte", "Votre structure", "Votre activité", "Vos justificatifs", "Validation"];

/* ---------- 1. /inscription/compte/creation ---------- */
function CompteCreationScreen({ set, onBack, onNext, onLogin }) {
  const [accept, setAccept] = useInsState(false);
  return (
    <PageShell>
      <NumberStepper steps={INS_STEPS} current={0} />
      <PageHead title="Créez votre compte" sub="Ces informations vous permettront de vous connecter à pass Culture Pro." />
      <div className="pc-form" style={{ gap: 24 }}>
        <div style={{ display: "flex", gap: 16 }}>
          <div style={{ flex: 1 }}><TextInput label="Prénom" required placeholder="Votre prénom" /></div>
          <div style={{ flex: 1 }}><TextInput label="Nom" required placeholder="Votre nom" /></div>
        </div>
        <TextInput label="Adresse email" required hint="Format : email@exemple.com" placeholder="Votre adresse email"
          onChange={(v) => set && set({ email: v })} />
        <PasswordInput required />
        <CheckboxRow checked={accept} onToggle={() => setAccept(!accept)}
          label="J'accepte d'être contacté par email pour recevoir les nouveautés du pass Culture et contribuer à son amélioration (facultatif)" />
        <NoteCard title="Acceptation des conditions et protection des données">
          En cliquant sur S'inscrire, vous acceptez nos <a className="pc-inlink pc-inlink--brand" href="#" onClick={(e) => e.preventDefault()}>Conditions générales d'utilisation</a>. Pour la gestion de vos données personnelles par la SAS pass Culture, vous pouvez consulter la charte des données personnelles ou contacter <a className="pc-inlink pc-inlink--brand" href="#" onClick={(e) => e.preventDefault()}>dpo@passculture.app</a>.
        </NoteCard>
      </div>
      <div className="pc-actions">
        <Button variant="secondary" onClick={onBack}>Retour</Button>
        <span />
        <Button variant="primary" onClick={onNext}>Continuer</Button>
      </div>
      <button type="button" className="pc-login" style={{ alignSelf: "center" }} onClick={onLogin}>
        <span className="pc-login__txt">Vous avez déjà un compte ?</span>
        <span className="pc-login__cta">
          <span className="pc-login__circle"><Icon name="arrowRight" size={16} strokeWidth={2.5} /></span>
          Se connecter
        </span>
      </button>
    </PageShell>
  );
}

/* ---------- 1b. /inscription/compte/validation-email ---------- */
function ValidationEmailScreen({ email, onBack, onValidate }) {
  return (
    <PageShell>
      <PageHead title="Validez votre adresse email" />
      <p style={{ fontSize: 16, fontWeight: 500, lineHeight: "25.6px", margin: 0 }}>
        Cliquez sur le lien envoyé par email à <strong>{email || "votre adresse email"}</strong>
      </p>
      <NoteCard title="Email non reçu ?">Vérifiez vos spams.</NoteCard>
      <div className="pc-actions">
        <Button variant="secondary" onClick={onBack}>Retour</Button>
        <span />
        <Button variant="primary" onClick={onValidate}>Valider mon email</Button>
      </div>
    </PageShell>
  );
}

/* ---------- 2. /inscription/structure/identification ---------- */
function StructureIdentificationScreen({ state, set, onBack, onNext, onModify }) {
  const togglePub = (id) => {
    const has = state.publics.includes(id);
    set({ publics: has ? state.publics.filter((p) => p !== id) : [...state.publics, id] });
  };
  return (
    <PageShell avatar>
      <NumberStepper steps={INS_STEPS} current={1} />
      <PageHead title="Votre structure" sub="Vérifiez les informations récupérées depuis votre SIRET et complétez les champs manquants." />
      <div className="pc-form" style={{ gap: 24 }}>
        <div>
          <div className="pc-titlebar" style={{ marginBottom: 8 }}>
            <h3>Informations</h3>
            <Button variant="neutral" size="sm" onClick={onModify}><Icon name="pencil" size={16} /> Modifier le SIRET</Button>
          </div>
          <Recap rows={[
            ["Numéro de SIRET", state.siret ? state.siret : "456 7643 57674 56654"],
            ["Raison sociale", "Librairie du Futur"],
          ]} />
        </div>

        <div>
          <h2 className="pc-grouphead" style={{ marginBottom: 4 }}>À qui souhaitez-vous destiner vos offres sur le pass Culture ? *</h2>
          <p className="pc-group__hint" style={{ margin: "0 0 12px" }}>Sélectionnez au moins une option</p>
          <div className="pc-choices">
            <Choice kind="checkbox" large mediumLabel label="Aux jeunes via l'application pass Culture"
              selected={state.publics.includes("jeunes")} onToggle={() => togglePub("jeunes")} />
            <Choice kind="checkbox" large mediumLabel label="Aux groupes scolaires via ADAGE"
              selected={state.publics.includes("scolaires")} onToggle={() => togglePub("scolaires")} />
          </div>
        </div>
        <Banner>Vous pourrez cumuler les deux types d'offres avec un seul compte pass Culture Pro.</Banner>

        <div>
          <h2 className="pc-grouphead" style={{ marginBottom: 4 }}>Disposez-vous d'un lieu ouvert au public ?</h2>
          <p className="pc-group__hint" style={{ margin: "0 0 12px" }}>Sélectionnez une des options.</p>
          <div className="pc-choices">
            <Choice kind="radio" large mediumLabel label="Oui, j'ai un lieu fixe ouvert au public"
              desc="Le public se rend dans un local à ma disposition : salle, boutique, musée, cinéma…"
              selected={state.reception === "oui"} onToggle={() => set({ reception: "oui" })} />
            <Choice kind="radio" large mediumLabel label="Non, je n'ai pas de lieu fixe ouvert au public"
              desc="J'interviens en ligne, chez des tiers ou de façon ponctuelle : cinéma itinérant, spectacles…"
              selected={state.reception === "non"} onToggle={() => set({ reception: "non" })} />
          </div>
        </div>

        {state.reception === "oui" && (
          <div className="pc-form">
            <TextInput label="Adresse postale" required icon="pin" hint="Cette adresse postale sera affichée sur le pass Culture."
              value={state.address} count={80} onChange={(v) => set({ address: v })} />
            <LinkRow iconLeft="arrowRight" tone="neutral">Vous ne trouvez pas votre adresse ?</LinkRow>
          </div>
        )}
      </div>
      <div className="pc-actions">
        <Button variant="secondary" onClick={onBack}>Retour</Button>
        <span />
        <Button variant="primary" onClick={onNext}>Continuer</Button>
      </div>
    </PageShell>
  );
}

/* ---------- 2b. /inscription/structure/recherche (modifier le SIRET) ---------- */
function RechercheSiretScreen({ state, set, onContinue }) {
  return (
    <PageShell avatar>
      <PageHead title="Votre numéro SIRET"
        sub="Le SIRET est un identifiant à 14 chiffres attribué à chaque structure. Vous le trouverez sur vos documents administratifs (avis de situation SIRENE, factures, contrats)." subLg />
      <div className="pc-form">
        <TextInput label="Numéro de SIRET" required placeholder="Ex : 418 166 096 00069"
          value={state.siret} onChange={(v) => set({ siret: v })} />
        <LinkRow iconLeft="external" tone="neutral">Vous ne connaissez pas votre SIRET ? Consultez l'Annuaire des Entreprises</LinkRow>
        <NoteCard title="Vous êtes un équipement d'une collectivité ou d'un établissement public ?">
          Renseignez le SIRET de la structure à laquelle vous êtes rattaché.
          <div style={{ marginTop: 8 }}><LinkRow iconLeft="external" tone="neutral">En savoir plus</LinkRow></div>
        </NoteCard>
      </div>
      <div className="pc-actions--center" style={{ display: "flex" }}>
        <Button variant="primary" onClick={onContinue}>Continuer</Button>
      </div>
    </PageShell>
  );
}

/* ---------- 3. /inscription/structure/activite (page partenaire) ---------- */
const DOMAINS = [
  "Architecture",
  "Arts du cirque et arts de la rue",
  "Arts numériques",
  "Arts visuels, arts plastiques, arts appliqués",
  "Bande dessinée",
  "Cinéma, audiovisuel",
  "Culture scientifique, technique et industrielle",
  "Danse",
  "Design",
  "Développement durable",
  "Média et information",
  "Mémoire",
  "Musique",
  "Patrimoine",
  "Photographie",
  "Théâtre, expression dramatique, marionnettes",
  "Univers du livre, de la lecture et des écritures",
];

function PagePartenaireScreen({ state, set, onBack, onNext }) {
  const websites = state.websites && state.websites.length ? state.websites : [""];
  const setWebsite = (i, v) => { const next = [...websites]; next[i] = v; set({ websites: next }); };
  const addWebsite = () => set({ websites: [...websites, ""] });
  const removeWebsite = (i) => { const next = websites.filter((_, j) => j !== i); set({ websites: next.length ? next : [""] }); };
  const fileRef = React.useRef(null);
  const openPicker = () => fileRef.current && fileRef.current.click();
  const handleFile = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => set({ cover: { url: e.target.result, name: file.name } });
    reader.readAsDataURL(file);
  };
  return (
    <PageShell wide avatar>
      <input ref={fileRef} type="file" accept="image/png,image/jpeg" style={{ display: "none" }}
        onChange={(e) => { handleFile(e.target.files[0]); e.target.value = ""; }} />
      <div className="pc-stepper-wrap"><NumberStepper steps={INS_STEPS} current={2} /></div>
      <PageHead title="Votre page partenaire"
        sub="Cette page est la vitrine de votre structure. Voici à droite un aperçu de ce que verront les jeunes et les enseignants." />
      <div className="pc-2col">
        <div className="pc-2col__form">
          <TextInput label="Nom public de votre structure" required value={state.pubname}
            hint="Le nom tel qu'il apparaîtra aux jeunes." count={60} onChange={(v) => set({ pubname: v })} />
          <Select label="Activité principale" required placeholder="Sélectionnez votre activité"
            options={activityOptions(state.reception)}
            value={state.activity} onChange={(id) => set({ activity: id })} />
          <MultiSelect label="Domaines d'activité" options={DOMAINS}
            values={state.domains} onChange={(v) => set({ domains: v })} />
          <TextInput label="Téléphone" required icon="phone" placeholder="+33 6 12 34 56 78" value={state.phone} onChange={(v) => set({ phone: v })} />

          <div className="pc-field" style={{ gap: 8 }}>
            <span className="pc-field__label">Site internet et réseaux sociaux <span className="pc-field__oblig" style={{ float: "right" }}>Obligatoire</span></span>
            {websites.map((w, i) => (
              <div className="pc-linkfield" key={i}>
                <TextInput icon="globe" placeholder="https://www.votre-site.com" value={w} onChange={(v) => setWebsite(i, v)} />
                {websites.length > 1 && (
                  <button type="button" className="pc-linkfield__del" onClick={() => removeWebsite(i)} aria-label="Supprimer ce lien"><Icon name="close" size={18} /></button>
                )}
              </div>
            ))}
            <button type="button" className="pc-addlink" onClick={addWebsite}>
              <span className="pc-addlink__plus"><Icon name="plus" size={14} strokeWidth={2.5} /></span> Ajouter un lien
            </button>
          </div>

          <div>
            <p className="pc-group__label" style={{ marginBottom: 8, display: "flex", alignItems: "center", gap: 8 }}>
              Image de couverture <span className="pc-badge-reco">Recommandé</span>
            </p>
            <CoverUpload value={state.cover} onOpen={openPicker} onFile={handleFile} onRemove={() => set({ cover: null })} />
          </div>
        </div>
        <aside className="pc-2col__aside">
          <PhonePreview name={state.pubname} activity={state.activity}
            domains={state.domains} phone={state.phone} websites={websites}
            cover={state.cover} onPickCover={openPicker} />
        </aside>
      </div>
      <div className="pc-actions">
        <Button variant="secondary" onClick={onBack}>Retour</Button>
        <span />
        <Button variant="primary" onClick={onNext}>Continuer</Button>
      </div>
    </PageShell>
  );
}

/* ---------- 4. /inscription/structure/documents ---------- */
function DocumentsScreen({ state, onBack, onNext }) {
  const docs = buildDocuments(state);
  return (
    <PageShell avatar>
      <div className="pc-stepper-wrap"><NumberStepper steps={INS_STEPS} current={3} /></div>
      <PageHead title="Vos justificatifs"
        sub="Ces éléments nous permettent d'évaluer votre éligibilité au pass Culture. Les champs suivis d'un * sont obligatoires." />
      <div className="pc-form" style={{ gap: 32 }}>
        {docs.map((d) => (
          <div key={d.key}>
            <h3 className="pc-doc__title">{d.title}{d.required && " *"}</h3>
            {d.desc && <p className="pc-doc__desc">{d.desc}</p>}
            <DocUpload formats={d.formats} max={d.max} />
          </div>
        ))}
      </div>
      <div className="pc-actions">
        <Button variant="secondary" onClick={onBack}>Retour</Button>
        <span />
        <Button variant="primary" onClick={onNext}>Continuer</Button>
      </div>
    </PageShell>
  );
}

/* ---------- 5. /inscription/structure/confirmation ---------- */
// Libellés des publics, alignés sur l'écran d'identification de la structure.
const PUBLIC_LABELS = {
  jeunes: "Aux jeunes via l'application pass Culture",
  scolaires: "Aux groupes scolaires via ADAGE",
};
// Libellés courts + noms de fichiers pour chaque justificatif (clés issues de buildDocuments).
const DOC_LABELS = {
  desc: "Description des offres",
  casier: "Extrait de casier judiciaire",
  cv: "CV ou portfolio",
  son: "Diplôme métiers du son",
  grille: "Grille tarifaire",
  locaux: "Photos des locaux",
  pdv: "Photos du point de vente",
};
const DOC_FILES = {
  desc: ["description-offres.pdf"],
  casier: ["casier-judiciaire.pdf"],
  cv: ["cv-portfolio.pdf"],
  son: ["diplome-son.pdf"],
  grille: ["grille-tarifaire.pdf"],
  locaux: ["image1.jpg", "image2.jpg", "image3.jpg"],
  pdv: ["image1.jpg", "image2.jpg", "image3.jpg"],
};

// Pile de valeurs alignées à droite (téléphone unique → 1 ligne ; fichiers multiples → n lignes).
const RecapStack = ({ items }) => (
  <span className="pc-recap__stack">
    {items.map((it, i) => <span key={i}>{it}</span>)}
  </span>
);

function ValidationScreen({ state, onBack, onValidate, goto }) {
  const hasLieu = state.reception !== "non";
  const websites = (state.websites || []).filter(Boolean);

  // Public cible — reflète exactement les cases cochées dans le parcours.
  const pubs = (state.publics || []).filter((p) => PUBLIC_LABELS[p]);
  const pubLabels = pubs.length ? pubs.map((p) => PUBLIC_LABELS[p]) : [PUBLIC_LABELS.jeunes];

  // Votre structure
  const structureRows = [
    ["Numéro de SIRET", state.siret || "456 7643 57674 56654"],
    ["Raison sociale", "Librairie du Futur"],
    ["Public cible", pubLabels.length > 1 ? <RecapStack items={pubLabels} /> : pubLabels[0]],
    ["Accueil du public", hasLieu ? "Oui" : "Non"],
  ];
  if (hasLieu) structureRows.push(["Adresse", state.address || "13 avenue Joffre, 75001 Paris"]);

  // Votre page partenaire
  const partenaireRows = [
    ["Nom public", state.pubname || "Librairie du Futur"],
    ["Activité principale", state.activity || "Librairie"],
    ["Domaines d'activité", (state.domains && state.domains.length) ? state.domains.join(", ") : "Univers du livre, de la lecture et des écritures"],
    ["Téléphone", state.phone || "+33 6 12 34 56 78"],
    ["Site internet", websites.length > 1 ? <RecapStack items={websites} /> : (websites[0] || "https://www.siteinternet.com")],
    ["Photo", (state.cover && state.cover.name) || "photo-façade.jpg"],
  ];

  // Vos justificatifs — même liste que la page « Vos justificatifs » (dépend de l'activité / des publics).
  const docs = buildDocuments(state);
  const justifRows = docs.map((d) => {
    const files = DOC_FILES[d.key] || ["document.pdf"];
    return [
      DOC_LABELS[d.key] || d.title,
      files.length > 1 ? <RecapStack items={files} /> : files[0],
    ];
  });

  return (
    <PageShell avatar>
      <NumberStepper steps={INS_STEPS} current={4} />
      <PageHead title="Vérifiez vos informations" />
      <div className="pc-review">
        <RecapBlock title="Votre structure" onEdit={() => goto("identification")} rows={structureRows} />
        <RecapBlock title="Votre page partenaire" onEdit={() => goto("activite")} rows={partenaireRows} />
        <RecapBlock title="Vos justificatifs" onEdit={() => goto("documents")} rows={justifRows} />
      </div>
      <Banner>Vous pourrez modifier ces informations à tout moment depuis votre espace partenaire.</Banner>
      <div className="pc-actions">
        <Button variant="secondary" onClick={onBack}>Retour</Button>
        <span />
        <Button variant="primary" onClick={onValidate}>Valider et créer ma structure</Button>
      </div>
    </PageShell>
  );
}

/* ---------- /onboarding ---------- */
// Cartes affichées selon le(s) public(s) cible(s) choisi(s) dans le parcours.
const ONB_CARDS = {
  jeunes: {
    img: "../assets/onboarding-jeunes.png",
    alt: "Sur l'application mobile à destination des jeunes",
    title: "Créez votre première offre pour la rendre visible aux jeunes",
    body: <>Vos offres seront visibles par <span className="pc-onb__hl">+ de 4 millions de jeunes</span> inscrits sur l'application mobile pass Culture.</>,
    cta: "Créer une offre",
  },
  scolaires: {
    img: "../assets/onboarding-adage.png",
    alt: "Sur ADAGE à destination des enseignants",
    title: "Sur ADAGE à destination des enseignants",
    body: <>Vos offres seront visibles <span className="pc-onb__hl">par tous les enseignants</span> des collèges et lycées publics et privés sous contrat.</>,
    cta: "Déposer un dossier ADAGE",
  },
};

function OnboardingScreen({ state, onFinish, onRestart }) {
  // Publics réellement choisis (ordre : jeunes puis scolaires). Repli : les deux cartes.
  const chosen = ["jeunes", "scolaires"].filter((k) => (state.publics || []).includes(k));
  const cards = chosen.length ? chosen : ["jeunes", "scolaires"];
  const solo = cards.length === 1;

  const hasJeunes = cards.includes("jeunes");
  const intro = hasJeunes
    ? "Votre page partenaire est en ligne sur l'application pass Culture. Pour qu'elle soit visible par les jeunes, il vous reste une étape : publier votre première offre."
    : "Votre structure est créée. Pour proposer vos offres aux groupes scolaires, il vous reste une étape : déposer votre dossier sur ADAGE.";

  return (
    <PageShell wide avatar onLogo={onRestart}>
      <div className={`pc-onb${solo ? " pc-onb--solo" : ""}`}>
        <h1 className="pc-onb__title">Bienvenue sur pass Culture Pro&nbsp;!</h1>

        <div className="pc-onb__banner">
          <span className="pc-onb__banner-ic"><Icon name="info" size={16} /></span>
          <p className="pc-onb__banner-txt">Notre équipe vous contactera par email pour vous demander vos justificatifs d'inscription. Pensez à vérifier vos spams.</p>
        </div>

        <p className="pc-onb__intro">{intro}</p>

        <div className={`pc-onb__cards${solo ? " pc-onb__cards--solo" : ""}`}>
          {cards.map((k) => {
            const c = ONB_CARDS[k];
            return (
              <div className="pc-onb__card" key={k}>
                <img className="pc-onb__card-img" src={c.img} alt={c.alt} />
                <h2 className="pc-onb__card-title">{c.title}</h2>
                <p className="pc-onb__card-body">{c.body}</p>
                <Button variant="primary" full onClick={onFinish}>{c.cta}</Button>
              </div>
            );
          })}
        </div>

        <button type="button" className="pc-onb__later" onClick={onFinish}>
          Je le ferai plus tard
          <span className="pc-onb__later-circle"><Icon name="arrowRight" size={16} strokeWidth={2.5} /></span>
        </button>
      </div>
    </PageShell>
  );
}

/* ---------- /onboarding/confirmation — parcours terminé ---------- */
function FinParcoursScreen({ onRestart }) {
  return (
    <PageShell avatar onLogo={onRestart}>
      <div className="pc-success">
        <span className="pc-success__badge"><Icon name="check" size={40} strokeWidth={2.5} /></span>
        <h1 className="pc-success__title">Votre inscription est terminée</h1>
        <p className="pc-success__sub">
          Merci&nbsp;! Votre parcours d'inscription est terminé. Vous pouvez retrouver et modifier toutes vos informations à tout moment depuis votre espace pass Culture Pro.
        </p>
        <div className="pc-actions--center" style={{ display: "flex", gap: 12, marginTop: 8 }}>
          <Button variant="secondary" onClick={onRestart}>Revenir au début</Button>
          <Button variant="primary">Accéder à mon espace</Button>
        </div>
      </div>
    </PageShell>
  );
}

Object.assign(window, {
  CompteCreationScreen, ValidationEmailScreen, StructureIdentificationScreen, RechercheSiretScreen, PagePartenaireScreen,
  DocumentsScreen, ValidationScreen, OnboardingScreen, FinParcoursScreen, INS_STEPS, DOMAINS,
});
