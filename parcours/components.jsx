// components.jsx — pass Culture Pro reusable components (cosmetic recreations).
const { useState, useRef, useEffect } = React;

/* ---------- Buttons ---------- */
const Button = ({ variant = "primary", size, children, onClick, disabled, type = "button", full }) => (
  <button type={type}
    className={`pc-btn pc-btn--${variant}${size === "sm" ? " pc-btn--sm" : ""}`}
    style={full ? { width: "100%" } : undefined}
    onClick={onClick} disabled={disabled}>
    {children}
  </button>
);

/* ---------- Header ---------- */
const Header = ({ onLogo, avatar }) => (
  <header className="pc-header">
    <img className="pc-header__logo" src="../assets/logo-pc-pro.svg" alt="pass Culture Pro"
      style={{ cursor: "pointer" }} onClick={() => (onLogo ? onLogo() : (window.__pcHome && window.__pcHome()))} />
    <div className="pc-header__actions">
      <Button variant="neutral" size="sm"><Icon name="external" size={18} /> Centre d'aide</Button>
      {avatar && <div className="pc-avatar"><Icon name="user" size={18} /></div>}
    </div>
  </header>
);

/* ---------- Footer ---------- */
const FOOTER_LINKS = [
  { label: "CGU professionnels", ext: true },
  { label: "Charte des Données Personnelles", ext: true },
  { label: "Accessibilité : non conforme" },
  { label: "Déclaration d'écoconception" },
  { label: "Gestion des cookies" },
];
const Footer = () => (
  <footer className="pc-footer">
    {FOOTER_LINKS.map((l) => (
      <a key={l.label}>{l.ext && <Icon name="external" size={16} />}{l.label}</a>
    ))}
  </footer>
);

/* ---------- Page shell ---------- */
const PageShell = ({ children, wide, onLogo, avatar }) => (
  <div className="pc-page">
    <Header onLogo={onLogo} avatar={avatar} />
    <main className="pc-main"><div className={`pc-col${wide ? " pc-col--wide" : ""} pc-fadein`}>{children}</div></main>
    <Footer />
  </div>
);

/* ---------- Page head ---------- */
const PageHead = ({ eyebrow, title, sub, center, subLg }) => (
  <div className={`pc-pagehead${center ? " center" : ""}`}>
    {eyebrow && <span className="pc-eyebrow">{eyebrow}</span>}
    <h1 className="pc-pagehead__title">{title}</h1>
    {sub && <p className={`pc-pagehead__sub${subLg ? " pc-pagehead__sub--lg" : ""}`}>{sub}</p>}
  </div>
);

/* ---------- Dots ---------- */
const Dots = ({ count, active }) => (
  <div className="pc-dots" role="tablist" aria-label="Progression">
    {Array.from({ length: count }).map((_, i) => (
      <span key={i} className={`pc-dot${i === active ? " is-active" : ""}`} />
    ))}
  </div>
);

/* ---------- Number stepper ---------- */
const NumberStepper = ({ steps, current }) => (
  <div className="pc-steps">
    {steps.map((label, i) => (
      <React.Fragment key={label}>
        {i > 0 && <span className="pc-step__conn" />}
        <div className="pc-step">
          <span className={`pc-step__num ${i < current ? "done" : i === current ? "active" : "todo"}`}>
            {i < current ? <Icon name="check" size={14} strokeWidth={3} /> : i + 1}
          </span>
          <span className={`pc-step__txt${i > current ? " muted" : ""}`}>{label}</span>
        </div>
      </React.Fragment>
    ))}
  </div>
);

/* ---------- Action row (Précédent · dots · Suivant) ---------- */
const ActionsRow = ({ onBack, onNext, backLabel = "Précédent", nextLabel = "Suivant", dotsCount, dotsActive, nextDisabled }) => (
  <div className="pc-actions">
    {onBack ? <Button variant="secondary" onClick={onBack}>{backLabel}</Button> : <span />}
    {dotsCount ? <Dots count={dotsCount} active={dotsActive} /> : <span />}
    {onNext ? <Button variant="primary" onClick={onNext} disabled={nextDisabled}>{nextLabel}</Button> : <span />}
  </div>
);

/* ---------- Info card (lilac) ---------- */
const InfoCard = ({ icon, title, children }) => (
  <div className="pc-infocard">
    <div className="pc-infocard__tile"><Icon name={icon} size={22} /></div>
    <div>
      <h3 className="pc-infocard__h">{title}</h3>
      <p className="pc-infocard__b">{children}</p>
    </div>
  </div>
);

/* ---------- Feature row (icon tile + text, no card bg) ---------- */
const FeatureRow = ({ icon, title, children }) => (
  <div className="pc-feature">
    <div className="pc-feature__ic"><Icon name={icon} size={24} /></div>
    <div>
      <h3 className="pc-feature__h">{title}</h3>
      <p className="pc-feature__b">{children}</p>
    </div>
  </div>
);

/* ---------- Banner ---------- */
const Banner = ({ children, icon = "info" }) => (
  <div className="pc-banner">
    <span className="pc-banner__ic"><Icon name={icon} size={20} /></span>
    <span className="pc-banner__txt">{children}</span>
  </div>
);

/* ---------- Selectable choice (checkbox / radio, optional icon tile) ---------- */
const Choice = ({ kind = "checkbox", icon, iconRight, label, desc, selected, onToggle, large, mediumLabel }) => (
  <button type="button" className={`pc-choice${selected ? " is-selected" : ""}${large ? " pc-choice--lg" : ""}${mediumLabel ? " pc-choice--mdlabel" : ""}`} onClick={onToggle} aria-pressed={selected}>
    <span className={`pc-choice__box${kind === "radio" ? " radio" : ""}`}>
      {kind === "checkbox" && selected && <Icon name="check" size={13} strokeWidth={3} />}
      {kind === "radio" && selected && <span className="pc-choice__dot" />}
    </span>
    {icon && <span className="pc-choice__ico"><Icon name={icon} size={22} /></span>}
    <span style={{ flex: 1 }}>
      <span className="pc-choice__lbl">{label}</span>
      {desc && <span className="pc-choice__desc">{desc}</span>}
    </span>
    {iconRight && <span className="pc-choice__icoR"><Icon name={iconRight} size={30} strokeWidth={1.6} /></span>}
  </button>
);

const ChoiceGroup = ({ label, hint, children }) => (
  <div>
    {label && <p className="pc-group__label">{label}</p>}
    {hint && <p className="pc-group__hint">{hint}</p>}
    <div className="pc-choices">{children}</div>
  </div>
);

/* ---------- Text input ---------- */
const TextInput = ({ label, required, hint, hintError, icon, value, placeholder, count, onChange, type = "text" }) => {
  const [v, setV] = useState(value || "");
  const handle = (e) => { setV(e.target.value); onChange && onChange(e.target.value); };
  return (
    <div className="pc-field">
      {label && (hint ? (
        <>
          <span className="pc-field__label">{label}</span>
          <div className="pc-field__top">
            <span className={`pc-field__hint${hintError ? " pc-field__hint--err" : ""}`}>{hint}</span>
            {required && <span className="pc-field__oblig">Obligatoire</span>}
          </div>
        </>
      ) : (
        <div className="pc-field__top">
          <span className="pc-field__label">{label}</span>
          {required && <span className="pc-field__oblig">Obligatoire</span>}
        </div>
      ))}
      <div className="pc-input">
        {icon && <span className="pc-input__ic"><Icon name={icon} size={20} /></span>}
        <input value={v} placeholder={placeholder} type={type} onChange={handle} />
      </div>
      {count && <span className="pc-field__count">{v.length}/{count}</span>}
    </div>
  );
};

/* ---------- Password input (toggle + live rules) ---------- */
const PasswordInput = ({ label = "Mot de passe", required }) => {
  const [v, setV] = useState("");
  const [show, setShow] = useState(false);
  const rules = [
    { id: "len", label: "12 caractères", ok: v.length >= 12 },
    { id: "min", label: "1 minuscule", ok: /[a-z]/.test(v) },
    { id: "maj", label: "1 majuscule", ok: /[A-Z]/.test(v) },
    { id: "num", label: "1 chiffre", ok: /[0-9]/.test(v) },
    { id: "spe", label: "1 caractère spécial", ok: /[^a-zA-Z0-9]/.test(v) },
  ];
  return (
    <div className="pc-field">
      <div className="pc-field__top">
        <span className="pc-field__label">{label}</span>
        {required && <span className="pc-field__oblig">Obligatoire</span>}
      </div>
      <div className="pc-input">
        <input value={v} type={show ? "text" : "password"} placeholder="Votre mot de passe" onChange={(e) => setV(e.target.value)} />
        <button type="button" className="pc-input__toggle" onClick={() => setShow(!show)} aria-label={show ? "Masquer" : "Afficher"}>
          <Icon name={show ? "eyeOff" : "eye"} size={20} />
        </button>
      </div>
      <div className="pc-pwrules">
        {rules.map((r) => (
          <span key={r.id} className={`pc-pwrule-plain${r.ok ? " ok" : ""}`}>{r.label}</span>
        ))}
      </div>
    </div>
  );
};

/* ---------- Select / dropdown ---------- */
const Select = ({ label, required, placeholder = "Sélectionnez une option", options, value, onChange, hint }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);
  const current = options.find((o) => o.id === value);
  return (
    <div className="pc-field">
      {label && <div className="pc-field__top">
        <span className="pc-field__label">{label}</span>
        {required && <span className="pc-field__oblig">Obligatoire</span>}
      </div>}
      {hint && <span className="pc-field__hint">{hint}</span>}
      <div className={`pc-select${open ? " is-open" : ""}`} ref={ref}>
        <button type="button" className={`pc-select__btn${current ? "" : " is-placeholder"}`} onClick={() => setOpen(!open)}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
            {current && current.icon && <span style={{ color: "var(--color-icon-brand-primary)", display: "flex" }}><Icon name={current.icon} size={20} /></span>}
            {current ? current.label : placeholder}
          </span>
          <span className="pc-select__chev"><Icon name="chevDown" size={20} /></span>
        </button>
        {open && (
          <div className="pc-select__menu">
            {options.map((o) => (
              <button key={o.id} type="button" className={`pc-select__opt${o.id === value ? " is-active" : ""}`}
                onClick={() => { onChange(o.id); setOpen(false); }}>
                {o.icon && <span className="pc-select__optic"><Icon name={o.icon} size={20} /></span>}
                {o.label}
                {o.id === value && <span style={{ marginLeft: "auto", color: "var(--color-icon-brand-primary)", display: "flex" }}><Icon name="check" size={18} strokeWidth={2.5} /></span>}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

/* ---------- Upload zone ---------- */
const UploadZone = ({ filename, hint = "PDF, PNG, JPG acceptés (maximum 5 Mo)", filesize = "1,2 Mo" }) => {
  const [file, setFile] = useState(filename || null);
  if (file) {
    return (
      <div className="pc-filechip">
        <span className="pc-filechip__ic"><Icon name="doc" size={22} /></span>
        <span className="pc-filechip__name">{file}</span>
        <span className="pc-filechip__size">{filesize}</span>
        <button type="button" className="pc-filechip__x" onClick={() => setFile(null)} aria-label="Supprimer"><Icon name="close" size={18} /></button>
      </div>
    );
  }
  return (
    <button type="button" className="pc-upload" onClick={() => setFile("document-importe.pdf")}>
      <span className="pc-upload__ic"><Icon name="upload" size={22} /></span>
      <span className="pc-upload__main">Importer un fichier</span>
      <span className="pc-upload__hint">ou glissez-déposez ici · {hint}</span>
    </button>
  );
};

/* ---------- Plain checkbox row (no card) ---------- */
const CheckboxRow = ({ label, checked, onToggle }) => (
  <button type="button" className="pc-checkrow" onClick={onToggle} aria-pressed={checked}>
    <span className={`pc-checkrow__box${checked ? " is-checked" : ""}`}>{checked && <Icon name="check" size={13} strokeWidth={3} />}</span>
    <span className="pc-checkrow__lbl">{label}</span>
  </button>
);

/* ---------- Multi-select (checkbox dropdown) ---------- */
const MultiSelect = ({ label, placeholder = "Sélectionnez une ou plusieurs options", options, values, onChange }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);
  const toggle = (v) => onChange(values.includes(v) ? values.filter((x) => x !== v) : [...values, v]);
  return (
    <div className="pc-field">
      {label && <span className="pc-field__label">{label}</span>}
      <div className={`pc-select${open ? " is-open" : ""}`} ref={ref}>
        <button type="button" className={`pc-select__btn${values.length ? "" : " is-placeholder"}`} onClick={() => setOpen(!open)}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 10, overflow: "hidden" }}>
            {values.length > 0 && <span className="pc-ms__count">{values.length}</span>}
            <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              {values.length ? values.join(", ") : placeholder}
            </span>
          </span>
          <span className="pc-select__chev"><Icon name="chevDown" size={20} /></span>
        </button>
        {open && (
          <div className="pc-select__menu">
            {options.map((o) => (
              <button key={o} type="button" className="pc-select__opt" onClick={() => toggle(o)}>
                <span className={`pc-checkrow__box pc-checkrow__box--sm${values.includes(o) ? " is-checked" : ""}`}>
                  {values.includes(o) && <Icon name="check" size={11} strokeWidth={3} />}
                </span>
                {o}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

/* ---------- Cover upload (DS) — left form: chip when filled, dropzone when empty ---------- */
const CoverUpload = ({ value, onOpen, onFile, onRemove }) => {
  if (value) {
    return (
      <div className="pc-filechip">
        <span className="pc-filechip__ic"><Icon name="image" size={22} /></span>
        <span className="pc-filechip__name">{value.name}</span>
        <button type="button" className="pc-filechip__x" onClick={onRemove} aria-label="Supprimer"><Icon name="close" size={18} /></button>
      </div>
    );
  }
  return (
    <div className="pc-cover" onClick={onOpen}
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => { e.preventDefault(); onFile(e.dataTransfer.files[0]); }}>
      <span className="pc-cover__ic"><Icon name="upload" size={32} strokeWidth={1.6} /></span>
      <span className="pc-cover__main">Télécharger une photo</span>
      <span className="pc-cover__sub">ou glisser et déposer un fichier ici</span>
      <span className="pc-cover__hint">PNG, JPEG acceptés (maximum 5 Mo)</span>
    </div>
  );
};

/* ---------- Document upload (multi-file, count, disabled when full) ---------- */
const DocUpload = ({ formats = "PDF", max = 1 }) => {
  const [files, setFiles] = useState([]);
  const inputRef = useRef(null);
  const multiple = max > 1;
  const full = files.length >= max;
  const add = (list) => {
    if (!list || !list.length) return;
    const incoming = Array.from(list).map((f) => ({ name: f.name, size: "3 Mo" }));
    setFiles((prev) => [...prev, ...incoming].slice(0, max));
  };
  const remove = (i) => setFiles(files.filter((_, j) => j !== i));
  return (
    <div className="pc-docup">
      <div className={`pc-dropzone${full ? " is-disabled" : ""}`}
        onClick={() => { if (!full && inputRef.current) inputRef.current.click(); }}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => { e.preventDefault(); if (!full) add(e.dataTransfer.files); }}>
        <input ref={inputRef} type="file" multiple={multiple} style={{ display: "none" }}
          onChange={(e) => { add(e.target.files); e.target.value = ""; }} />
        <span className="pc-dropzone__ic"><Icon name="shareup" size={30} strokeWidth={1.6} /></span>
        <p className="pc-dropzone__main">
          <span className="pc-dropzone__link">{multiple ? "Téléchargez un ou plusieurs fichiers" : "Téléchargez un fichier"}</span>
          {" "}{multiple ? "ou déposez-les ici" : "ou déposez-le ici"}
        </p>
        <p className="pc-dropzone__hint">
          Formats acceptés : {formats}. Poids maximum : 5 Mo. {files.length}/{max} {max > 1 ? "fichiers" : "fichier"}.
        </p>
      </div>
      {files.map((f, i) => (
        <div className="pc-fileitem" key={i}>
          <div>
            <p className="pc-fileitem__name">{f.name}</p>
            <p className="pc-fileitem__meta">
              {f.size} <span className="pc-fileitem__sep">|</span>
              <span className="pc-fileitem__ok"><span className="pc-fileitem__okdot"><Icon name="check" size={10} strokeWidth={3} /></span> Fichier ajouté</span>
            </p>
          </div>
          <button type="button" className="pc-fileitem__del" onClick={() => remove(i)} aria-label="Supprimer le fichier"><Icon name="trash" size={20} /></button>
        </div>
      ))}
    </div>
  );
};

/* ---------- Recap box ---------- */
const Recap = ({ rows }) => (
  <div className="pc-recap">
    {rows.map((r) => (
      <div className="pc-recap__row" key={r[0]}><span className="pc-recap__k">{r[0]}</span><span className="pc-recap__v">{r[1]}</span></div>
    ))}
  </div>
);

/* ---------- Recap block with title + Modifier ---------- */
const RecapBlock = ({ title, rows, onEdit, editLabel = "Modifier" }) => (
  <div className="pc-recapblock">
    <div className="pc-titlebar">
      <h3>{title}</h3>
      <Button variant="neutral" size="sm" onClick={onEdit}><Icon name="pencil" size={16} /> {editLabel}</Button>
    </div>
    <Recap rows={rows} />
  </div>
);

/* ---------- Link row ---------- */
const LinkRow = ({ icon, iconLeft, tone, children, onClick }) => (
  <span className={`pc-linkrow${tone === "neutral" ? " pc-linkrow--neutral" : ""}`} onClick={onClick}>
    {iconLeft && <Icon name={iconLeft} size={18} />}{children}{icon && <Icon name={icon} size={18} />}
  </span>
);

/* ---------- Note (lilac / warning, filled icon, optional title + body) ---------- */
const NoteCard = ({ title, children, tone }) => (
  <div className={`pc-note${tone === "warning" ? " pc-note--warn" : ""}`}>
    <span className="pc-note__ic"><Icon name="info" size={15} /></span>
    <div>
      {title && <p className="pc-note__h">{title}</p>}
      {children && <div className="pc-note__b">{children}</div>}
    </div>
  </div>
);

/* ---------- Numbered step list ---------- */
const StepList = ({ items }) => (
  <div className="pc-steplist">
    {items.map((it, i) => (
      <div className="pc-steplist__item" key={i}>
        <div className="pc-steplist__rail">
          <span className="pc-steplist__num">{i + 1}</span>
          {i < items.length - 1 && <span className="pc-steplist__line" />}
        </div>
        <div className="pc-steplist__body">
          <h4 className="pc-steplist__h">{it.title}</h4>
          <p className="pc-steplist__b">{it.body}</p>
        </div>
      </div>
    ))}
  </div>
);

/* ---------- Justificatif card ---------- */
const Justif = ({ icon = "doc", title, desc, required }) => (
  <div className="pc-justif">
    <span className="pc-justif__ic"><Icon name={icon} size={22} /></span>
    <div style={{ flex: 1 }}>
      <h3 className="pc-justif__h">{title}</h3>
      {desc && <p className="pc-justif__b">{desc}</p>}
    </div>
    <span className={`pc-justif__tag${required ? " req" : ""}`}>{required ? "Obligatoire" : "Facultatif"}</span>
  </div>
);

/* ---------- Phone preview (page partenaire) ---------- */
const PhonePreview = ({ name, activity, domains = [], phone, websites = [], cover, onPickCover }) => (
  <div>
    <div className="pc-phone">
      <div className="pc-phone__notch" />
      {cover
        ? <div className="pc-phone__cover" style={{ backgroundImage: `url(${cover.url})` }} />
        : (
          <button type="button" className="pc-phone__cover pc-phone__cover--empty" onClick={onPickCover}>
            <Icon name="camera" size={28} strokeWidth={1.6} />
            <span>Ajoutez une image</span>
          </button>
        )}
      <div className="pc-phone__body">
        <h3 className="pc-phone__name">{name || "Nom de votre structure"}</h3>
        <p className="pc-phone__meta"><Icon name="store" size={14} />{activity || "Activité principale"}</p>
        {domains.length > 0 && (
          <div className="pc-phone__badges">
            {domains.map((d) => <span className="pc-phone__badge" key={d}>{d}</span>)}
          </div>
        )}
        {(phone || websites.filter(Boolean).length > 0) && (
          <div className="pc-phone__contact">
            {phone && <div className="pc-phone__row"><Icon name="phone" size={14} /><span className="pc-phone__rowtxt">{phone}</span></div>}
            {websites.filter(Boolean).map((w, i) => (
              <div className="pc-phone__row" key={i}><Icon name="globe" size={14} /><span className="pc-phone__rowtxt">{w}</span></div>
            ))}
          </div>
        )}
        <p className="pc-phone__sec">À propos</p>
        <div className="pc-skel pc-skel--line" style={{ width: "100%" }} />
        <div className="pc-skel pc-skel--line" style={{ width: "92%" }} />
        <div className="pc-skel pc-skel--line" style={{ width: "70%" }} />
        <p className="pc-phone__sec">Vos offres</p>
        <div className="pc-phone__offerskels">
          {[0, 1, 2].map((i) => (
            <div className="pc-skel-offer" key={i}>
              <div className="pc-skel pc-skel--thumb" />
              <div className="pc-skel pc-skel--line" style={{ width: "80%", marginTop: 6 }} />
              <div className="pc-skel pc-skel--line" style={{ width: "50%" }} />
            </div>
          ))}
        </div>
      </div>
    </div>
    <p className="pc-preview-label">Aperçu indicatif de votre page dans l'application</p>
  </div>
);

Object.assign(window, {
  Button, Header, Footer, PageShell, PageHead, Dots, NumberStepper, ActionsRow,
  InfoCard, FeatureRow, Banner, NoteCard, Choice, ChoiceGroup, CheckboxRow, TextInput, PasswordInput,
  Select, MultiSelect, UploadZone, CoverUpload, DocUpload,
  Recap, RecapBlock, LinkRow, StepList, Justif, PhonePreview,
});
