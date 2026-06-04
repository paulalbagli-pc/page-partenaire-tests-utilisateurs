// app.jsx — flow controller for the full pass Culture Pro inscription journey.
const { useState: useApp, useEffect: useAppEffect } = React;

const DEFAULT_DATA = {
  profile: "",
  email: "",
  siret: "",
  activity: "",
  reception: "",
  publics: [],
  address: "13 avenue Joffre, 75001 Paris",
  pubname: "Librairie du Futur",
  domains: [],
  phone: "",
  websites: [""],
};

// linear order used for prev/next where relevant
const ORDER = [
  "bienvenue", "carousel", "prochaines-etapes",
  "sim-siret", "sim-activity", "sim-reception", "sim-publics", "resultats",
  "compte", "identification", "activite", "documents", "validation", "onboarding", "termine",
];

function App() {
  const [route, setRoute] = useApp(() => localStorage.getItem("pcpro_route2") || "bienvenue");
  const [cIndex, setCIndex] = useApp(() => Number(localStorage.getItem("pcpro_carousel") || 0));
  const [data, setData] = useApp(() => {
    try { return { ...DEFAULT_DATA, ...(JSON.parse(localStorage.getItem("pcpro_data2")) || {}) }; }
    catch { return { ...DEFAULT_DATA }; }
  });

  useAppEffect(() => { localStorage.setItem("pcpro_route2", route); window.scrollTo(0, 0); }, [route]);
  useAppEffect(() => { localStorage.setItem("pcpro_carousel", String(cIndex)); window.scrollTo(0, 0); }, [cIndex]);
  useAppEffect(() => { localStorage.setItem("pcpro_data2", JSON.stringify(data)); }, [data]);

  const set = (patch) => setData((d) => ({ ...d, ...patch }));
  const go = (r) => setRoute(r);
  window.__pcHome = () => setRoute("bienvenue");
  const restart = () => { setData({ ...DEFAULT_DATA }); setCIndex(0); setRoute("bienvenue"); };
  const noop = () => {};
  const openExt = (url) => window.open(url, "_blank", "noopener");

  const onBienvenue = (profile) => {
    if (profile === "jeune") return openExt("https://passculture.app/creation-compte?from=home");
    if (profile === "enseignant") return go("bienvenue-enseignants");
    setCIndex(0); go("carousel"); // partenaire culturel
  };

  switch (route) {
    /* ---- SAS informatif ---- */
    case "bienvenue":
      return <BienvenueScreen state={data} set={set} onContinue={onBienvenue} onLogin={noop} />;
    case "bienvenue-enseignants":
      return <EnseignantsRedirectScreen onBack={() => go("bienvenue")}
        onAdage={() => openExt("https://adage-pr.phm.education.gouv.fr/")} />;
    case "carousel":
      return <InfoCarousel index={cIndex}
        onBack={() => (cIndex === 0 ? go("bienvenue") : setCIndex(cIndex - 1))}
        onNext={() => (cIndex === SAS_SLIDES.length - 1 ? go("prochaines-etapes") : setCIndex(cIndex + 1))} />;
    case "prochaines-etapes":
      return <ProchainesEtapesScreen onStart={() => go("sim-siret")} onBack={() => { setCIndex(SAS_SLIDES.length - 1); go("carousel"); }} />;

    /* ---- Simulateur ---- */
    case "sim-siret":
      return <SimSiret state={data} set={set} onBack={() => go("prochaines-etapes")} onNext={() => go("sim-reception")} />;
    case "sim-reception":
      return <SimReception state={data} set={set} onBack={() => go("sim-siret")} onNext={() => go("sim-activity")} />;
    case "sim-activity":
      return <SimActivity state={data} set={set} onBack={() => go("sim-reception")} onNext={() => go("sim-publics")} />;
    case "sim-publics":
      return <SimPublics state={data} set={set} onBack={() => go("sim-activity")} onNext={() => go("resultats")} />;
    case "resultats":
      return <ResultatsScreen state={data} onBack={() => go("sim-publics")} onContinue={() => go("compte")} onEmail={() => go("email-justifs")} />;
    case "email-justifs":
      return <EmailJustifsScreen onBack={() => go("resultats")} onSend={() => go("email-envoye")} />;
    case "email-envoye":
      return <EmailEnvoyeScreen onBack={() => go("resultats")} />;

    /* ---- Inscription ---- */
    case "compte":
      return <CompteCreationScreen set={set} onBack={() => go("resultats")} onNext={() => go("valider-email")} onLogin={noop} />;
    case "valider-email":
      return <ValidationEmailScreen email={data.email} onBack={() => go("compte")} onValidate={() => go("identification")} />;
    case "identification":
      return <StructureIdentificationScreen state={data} set={set} onBack={() => go("compte")} onNext={() => go("activite")} onModify={() => go("recherche")} />;
    case "recherche":
      return <RechercheSiretScreen state={data} set={set} onContinue={() => go("identification")} />;
    case "activite":
      return <PagePartenaireScreen state={data} set={set} onBack={() => go("identification")} onNext={() => go("documents")} />;
    case "documents":
      return <DocumentsScreen state={data} onBack={() => go("activite")} onNext={() => go("validation")} />;
    case "validation":
      return <ValidationScreen state={data} onBack={() => go("documents")} onValidate={() => go("onboarding")} goto={go} />;
    case "onboarding":
      return <OnboardingScreen state={data} onFinish={() => go("termine")} onRestart={restart} />;
    case "termine":
      return <FinParcoursScreen onRestart={restart} />;

    default:
      return <BienvenueScreen state={data} set={set} onContinue={() => go("carousel")} onLogin={noop} />;
  }
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
