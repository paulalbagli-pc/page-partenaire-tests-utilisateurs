// screens_sas.jsx — Phase 1: SAS informatif (bienvenue → carousel → prochaines étapes)
const { useState: useSasState } = React;

/* ---------- /bienvenue — profile selection ---------- */
const PROFILES = [
  { id: "partenaire", iconRight: "mask", label: "Partenaire culturel",
    desc: "Je travaille dans le secteur culturel et je souhaite proposer des offres" },
  { id: "jeune", iconRight: "backpack", label: "Jeune",
    desc: "J'ai entre 15 et 21 ans et je veux réserver des offres" },
  { id: "enseignant", iconRight: "notebook", label: "Personnel enseignant",
    desc: "Je souhaite réserver des activités culturelles pour mes élèves" },
];

function BienvenueScreen({ state, set, onContinue, onLogin }) {
  const sel = state.profile;
  return (
    <PageShell>
      <PageHead center title="Bienvenue sur pass Culture Pro" sub="Commençons par identifier votre profil" subLg />
      <div>
        <h2 className="pc-grouphead">Vous êtes :</h2>
        <div className="pc-choices">
          {PROFILES.map((p) => (
            <Choice key={p.id} kind="radio" large iconRight={p.iconRight} label={p.label} desc={p.desc}
              selected={sel === p.id} onToggle={() => set({ profile: p.id })} />
          ))}
        </div>
      </div>

      <div className="pc-actions--center" style={{ display: "flex" }}>
        <Button variant="primary" disabled={!sel} onClick={() => onContinue(sel)}>Continuer</Button>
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

/* ---------- /bienvenue/enseignants — wrong place redirect ---------- */
function EnseignantsRedirectScreen({ onBack, onAdage }) {
  return (
    <PageShell>
      <div className="pc-redirect">
        <span className="pc-redirect__ic"><Icon name="pin" size={88} strokeWidth={1.4} /></span>
        <h1 className="pc-redirect__title">Mince, vous êtes au mauvais endroit !</h1>
        <p className="pc-redirect__sub">Pour réserver des activités culturelles avec vos classes, utilisez la plateforme ADAGE.</p>
        <div className="pc-redirect__actions">
          <Button variant="secondary" onClick={onBack}>Retour</Button>
          <Button variant="primary" onClick={onAdage}>Accéder à ADAGE</Button>
        </div>
      </div>
    </PageShell>
  );
}

/* ---------- Carousel — 4 informative screens ---------- */
const SAS_SLIDES = [
  {
    title: "Deux manières de vous faire connaître",
    sub: "Les jeunes peuvent découvrir vos offres de deux façons différentes :",
    render: () => (
      <>
        <div className="pc-bigpoints">
          <p className="pc-bigpoint">1) Via <mark className="pc-hl">l'application</mark> pass Culture dédiée aux <mark className="pc-hl">jeunes</mark></p>
          <p className="pc-bigpoint">2) Via ADAGE pour les <mark className="pc-hl">groupes scolaires</mark></p>
        </div>
        <Banner>Vous pourrez cumuler les deux types d'offres avec un seul compte pass Culture Pro.</Banner>
      </>
    ),
  },
  {
    title: "Offres pour les jeunes via l'application",
    sub: "Diffusez vos offres gratuites ou payantes auprès des 15-21 ans",
    render: () => (
      <>
        <InfoCard icon="ticket" title="Qui réserve ?">
          Les jeunes de 15 à 21 ans réservent directement via l'application pass Culture.
        </InfoCard>
        <InfoCard icon="euro" title="Comment ça fonctionne ?">
          Les jeunes paient avec leur crédit personnel (50€ à 200€). Vous recevez le paiement sous 2 à 3 semaines.
        </InfoCard>
        <LinkRow icon="external">Exemples d'offres pour les jeunes</LinkRow>
      </>
    ),
  },
  {
    title: "Offres pour les groupes scolaires",
    sub: "Intervenez auprès des classes",
    render: () => (
      <>
        <InfoCard icon="ticket" title="Qui réserve ?">
          Le corps enseignant réserve pour les classes (de la 6e à la Terminale) via la plateforme ADAGE.
        </InfoCard>
        <InfoCard icon="euro" title="Comment ça fonctionne ?">
          Déposez votre dossier ADAGE pour obtenir un référencement. Les établissements paient avec leur budget pass Culture. Vous recevez le paiement sous 2 à 3 semaines.
        </InfoCard>
        <InfoCard icon="hourglass" title="Combien de temps ça prend ?">
          pass Culture Pro : quelques jours. <strong>Référencement ADAGE : 2 à 9 mois</strong> (selon commissions régionales). Vous pouvez démarrer avec des offres via l'application destinée aux jeunes en attendant.
        </InfoCard>
        <LinkRow icon="external">Exemples d'offres pour les groupes scolaires</LinkRow>
      </>
    ),
  },
  {
    title: "Pourquoi rejoindre le pass Culture ?",
    sub: "Découvrez les avantages pour votre structure",
    render: () => (
      <div style={{ display: "flex", flexDirection: "column", gap: 32, paddingTop: 8 }}>
        <FeatureRow icon="user" title="4 millions de jeunes">
          Touchez une audience de 15-21 ans partout en France, activement à la recherche d'expériences culturelles
        </FeatureRow>
        <FeatureRow icon="rocket" title="Une inscription simple et rapide">
          Contrairement aux appels à projet lourds et complexes, l'inscription à pass Culture Pro est simple et guidée
        </FeatureRow>
        <FeatureRow icon="cards" title="Publiez quand vous voulez">
          Créez et modifiez vos offres, qu'elles soient gratuites ou payantes, à tout moment de l'année
        </FeatureRow>
      </div>
    ),
  },
];

function InfoCarousel({ index, onBack, onNext }) {
  const slide = SAS_SLIDES[index];
  return (
    <PageShell>
      <PageHead center title={slide.title} sub={slide.sub} subLg />
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>{slide.render()}</div>
      <ActionsRow
        onBack={onBack}
        onNext={onNext}
        backLabel="Précédent"
        nextLabel="Suivant"
        dotsCount={SAS_SLIDES.length}
        dotsActive={index}
      />
    </PageShell>
  );
}

/* ---------- /bienvenue/prochaines-etapes ---------- */
function ProchainesEtapesScreen({ onStart, onBack }) {
  const steps = [
    { t: "Décrivez votre structure et votre activité culturelle - 5 minutes",
      b: "Renseignez les informations administratives et les domaines dans lesquels vous intervenez" },
    { t: "Nos équipes valident votre inscription - 48 heures",
      b: "Elles peuvent demander des documents complémentaires. Les offres scolaires nécessitent aussi que votre dossier Adage soit validé par des équipes externes." },
    { t: "Créez vos premières offres - 3 minutes",
      b: "Créez vos offres sur pass Culture Pro puis diffusez-les sur l'application pour les jeunes ou sur Adage." },
  ];
  return (
    <PageShell>
      <PageHead center title="Comment fonctionne l'inscription ?"
        sub="3 étapes simples avant d'être visible sur le pass Culture" subLg />
      <div className="pc-stepcards">
        {steps.map((s, i) => (
          <div className="pc-stepcard" key={i}>
            <span className="pc-stepcard__num">{i + 1}</span>
            <div>
              <h3 className="pc-stepcard__h">{s.t}</h3>
              <p className="pc-stepcard__b">{s.b}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="pc-note">
        <span className="pc-note__ic"><Icon name="info" size={15} /></span>
        <div>
          <p className="pc-note__h">Besoin de plus d'informations ?</p>
          <LinkRow icon="external">Participez à notre prochain webinaire</LinkRow>
        </div>
      </div>
      <div className="pc-actions--center" style={{ display: "flex" }}>
        <Button variant="primary" onClick={onStart}>Démarrer l'inscription</Button>
      </div>
    </PageShell>
  );
}

Object.assign(window, { BienvenueScreen, EnseignantsRedirectScreen, InfoCarousel, ProchainesEtapesScreen, SAS_SLIDES });
