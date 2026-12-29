"use client";
import { useState, useEffect, useRef } from "react";
import { LanguagePicker, useText } from "../language";
import { Services, paths } from "./Services";
import { Studio } from "./Studio";
import Location from "./Location";
import { useMotion } from "./motion";
const ig = "https://www.instagram.com/special.colorr/";
const map = "https://maps.app.goo.gl/CX15g7F5aKxV7hdb6";
const phone = "966557755601";
const reels = [
  "Dg-NXaBoyLk",
  "DhWGNdMxCWC",
  "DhWGLmXy5Mn",
  "DhiC43FzvFc",
  "Dha7d14IZDl",
  "DhTKHDekRMo",
  "Dg0od7GoAeh",
  "DhcPhZtoEMi",
  "Dhda7obJZC8",
  "DhKkMTfovX0",
];
function Icon({ name = "arrow" }: { name?: string }) {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path
        d={
          (
            {
              pin: "M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
              arrow: "M5 19 19 5M5 5h14v14",
              down: "M12 3v18m-7-7 7 7 7-7",
              menu: "M2 8h20M2 16h20",
              close: "M5 5l14 14M19 5 5 19",
              slide: "M9 6l-6 6 6 6m6-12 6 6-6 6",
              chat: "M4 17a9.5 9.5 0 1 1 3 3L2 22zM8 7q-2 2 2 6t6 2l-3-2-1 1-3-3 1-1z",
              prev: "M20 12H4m7-7-7 7 7 7",
              next: "M4 12h16m-7-7 7 7-7 7",
              ig: "M8 3h8q5 0 5 5v8q0 5-5 5H8q-5 0-5-5V8q0-5 5-5M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M17 7h.1",
            } as Record<string, string>
          )[name]
        }
      />
    </svg>
  );
}
function Brand() {
  return (
    <a className="brand" href="/" aria-label="Special Color">
      <img src="/logo.jpg" alt="Special Color" />
    </a>
  );
}
export default function Workshop({
  page = "home",
  index = -1,
}: {
  page?: string;
  index?: number;
}) {
  const home = page === "home";
  const select = (i: number) => {
    setChoice(i);
    sessionStorage.setItem("sc-service", String(i));
  };
  const choose = (i: number) => {
    setShade(i);
    setPicked(true);
    sessionStorage.setItem("sc-tone", String(i));
  };
  useEffect(() => {
    const saved = sessionStorage.getItem("sc-tone");
    if (saved !== null && /^[0-4]$/.test(saved)) {
      setShade(+saved);
      setPicked(true);
    }
    const item = sessionStorage.getItem("sc-service");
    if (item !== null && /^[0-3]$/.test(item)) setChoice(+item);
  }, []);

  const t = useText(),
    ar = t("", "ar", "") === "ar";
  const [menu, setMenu] = useState(false),
    [active, setActive] = useState("home"),
    [slide, setSlide] = useState(50),
    [choice, setChoice] = useState(0),
    [car, setCar] = useState(""),
    [note, setNote] = useState(""),
    [selected, setSelected] = useState(0);
  const gallery = useRef<HTMLDivElement>(null),
    dialog = useRef<HTMLDialogElement>(null);
  useMotion();
  const [service, setService] = useState(0),
    [shade, setShade] = useState(0),
    [picked, setPicked] = useState(false),
    [progress, setProgress] = useState(0);
  const startX = useRef(0);
  const shades = [
    [t("Champagne", "شامبين", "Champagne"), "#cea674", "none"],
    [
      t("Sapphire", "ياقوت أزرق", "Saphir"),
      "#405d88",
      "hue-rotate(183deg) saturate(1.55)",
    ],
    [
      t("Burgundy", "عنابي", "Bordeaux"),
      "#8f2835",
      "hue-rotate(-43deg) saturate(1.9)",
    ],
    [
      t("Emerald", "زمردي", "Émeraude"),
      "#2e665c",
      "hue-rotate(125deg) saturate(1.3)",
    ],
    [
      t("Graphite", "جرافيت", "Graphite"),
      "#9a9a9a",
      "grayscale(1) brightness(.86)",
    ],
  ];
  const nav = [
    ["home", t("Home", "الرئيسية", "Accueil")],
    ["services", t("Services", "خدماتنا", "Services")],
    ["colors", t("Paint studio", "الألوان", "Couleurs")],
    ["work", t("Our work", "أعمالنا", "Réalisations")],
    ["visit", t("Visit us", "موقعنا", "Accès")],
  ];
  const services = [
    [
      t("Body repair", "السمكرة وإصلاح الصدمات", "Carrosserie"),
      t(
        "We assess dents and panel alignment before reshaping the affected area and preparing it for paint.",
        "نفحص موضع الصدمة ومحاذاة الأجزاء، ثم نعيد تشكيل الصاج ونجهّز السطح للدهان.",
        "Nous examinons les bosses et les alignements avant de redresser la tôle et de préparer la surface.",
      ),
    ],
    [
      t("Paint matching", "مطابقة الألوان", "Raccord de teinte"),
      t(
        "We match the repaired panel to the surrounding paint, taking account of how the original finish has aged.",
        "نطابق درجة الجزء المُصلح مع الطلاء المحيط به، مع مراعاة تغيّر اللون الأصلي مع الوقت.",
        "La teinte est ajustée aux panneaux voisins en tenant compte du vieillissement de la peinture.",
      ),
    ],
    [
      t("Scratch repair", "معالجة الخدوش", "Réparation des rayures"),
      t(
        "The depth of a scratch determines whether the finish can be restored locally or the panel needs repainting.",
        "نحدّد عمق الخدش ونوضّح لك إن كانت المعالجة الموضعية تكفي أو يحتاج الجزء إلى إعادة دهان.",
        "La profondeur de la rayure détermine si une retouche suffit ou si le panneau doit être repeint.",
      ),
    ],
    [
      t("Full respray", "تجديد الطلاء بالكامل", "Peinture intégrale"),
      t(
        "Refresh the original finish or choose a custom shade with the workshop before the body is prepared for a full respray.",
        "جدّد لون سيارتك الأصلي أو اختر درجة جديدة مع فريق الورشة قبل تجهيز الهيكل وإعادة دهانه بالكامل.",
        "Retrouvez la teinte d’origine ou choisissez une nouvelle couleur avec notre équipe avant la remise en peinture complète.",
      ),
    ],
  ];
  const quote = t("Request an estimate", "اطلب تسعيرة", "Demander un devis"),
    close = t("Close", "إغلاق", "Fermer"),
    contact = t("WhatsApp", "واتساب", "WhatsApp");
  const labels = [
    t("At the workshop", "في الورشة", "À l’atelier"),
    t("Wheel details", "تفاصيل الجنوط", "Les jantes"),
    t("Red finish", "اللون الأحمر", "Finition rouge"),
    t("Inside the booth", "داخل غرفة الدهان", "En cabine"),
    t("Pearl white", "الأبيض اللؤلؤي", "Blanc nacré"),
    t("Exterior finish", "التشطيب الخارجي", "Finition extérieure"),
    t("Custom tones", "درجات خاصة", "Teintes spéciales"),
    t("Body lines", "خطوط الهيكل", "Lignes de carrosserie"),
    t("Back on the road", "بعد التجديد", "Après rénovation"),
    t("Evening light", "إضاءة المساء", "Lumière du soir"),
  ];
  useEffect(() => {
    const update = () => {
      const sections = Array.from(
        document.querySelectorAll<HTMLElement>("main>section[id]"),
      );
      setActive(
        sections
          .filter((s) => s.getBoundingClientRect().top < innerHeight * 0.43)
          .pop()?.id || "home",
      );
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenu(false);
    };
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("keydown", key);
    };
  }, []);
  const msg =
    t(
      "Hello Special Color, I would like an estimate.",
      "السلام عليكم فريق اللون الخاص، أرغب في تسعيرة مبدئية.",
      "Bonjour Special Color, je souhaite un devis.",
    ) +
    "\n" +
    services[choice][0] +
    "\n" +
    car.trim() +
    "\n" +
    note.trim() +
    (picked
      ? "\n" +
        t("Preferred shade", "اللون المفضل", "Teinte souhaitée") +
        " — " +
        shades[shade][0]
      : "");
  function move(n: number) {
    const el = gallery.current!;
    el.scrollBy({
      left:
        n * (ar ? -1 : 1) * (el.children[0].getBoundingClientRect().width + 16),
    });
  }
  function open(i: number) {
    setSelected(i);
    dialog.current?.showModal();
  }
  function change(n: number) {
    setSelected((s) => (s + n + reels.length) % reels.length);
  }
  return (
    <>
      <header
        id="top"
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) setMenu(false);
        }}
      >
        <Brand />
        <div className="reading" />
        <nav className={menu ? "expanded" : ""}>
          {nav.map(([id, label]) => (
            <a
              href={id === "home" ? "/" : "/" + id}
              key={id}
              aria-current={
                (home ? active : page) === id ? "location" : undefined
              }
            >
              {label}
            </a>
          ))}
          <a className="mobileQuote" href="/estimate">
            {quote} ↗
          </a>
        </nav>
        <aside>
          <LanguagePicker />
          <a className="headCta" href="/estimate">
            {quote}
            <Icon />
          </a>
          <button
            className="burger"
            aria-label={menu ? close : t("Menu", "القائمة", "Menu")}
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            <Icon name={menu ? "close" : "menu"} />
          </button>
        </aside>
      </header>
      <main className={home ? "" : "inner " + page}>
        {page === "services" && (
          <Services
            items={services}
            index={index}
            select={select}
            quote={quote}
          />
        )}
        {page === "colors" && (
          <Studio
            shades={shades}
            current={shade}
            choose={(i) => {
              choose(i);
              select(3);
            }}
            quote={quote}
          />
        )}
        {home && (
          <>
            <section className="hero" id="home">
              <div className="scene">
                <img
                  className="paint"
                  style={{ filter: shades[shade][2] }}
                  fetchPriority="high"
                  src="/paint.webp"
                  alt=""
                />
                <div className="lamp" />
              </div>
              <div className="intro">
                <div className="over">SPECIAL COLOR</div>
                <h1>
                  {t("Your color.", "لونك،", "Votre teinte.")}
                  <br />
                  <em>
                    {t("Our signature.", "بتوقيعنا.", "Notre signature.")}
                  </em>
                </h1>
                <p>
                  {t(
                    "Precision bodywork, paint matching and complete resprays in Al Khobar.",
                    "سمكرة ودهان سيارات في الخبر. من مطابقة اللون إلى تجديد الطلاء بالكامل.",
                    "Carrosserie, raccord de teinte et peinture intégrale à Al Khobar.",
                  )}
                </p>
                <div className="palette">
                  <div className="swatches" dir="ltr">
                    {shades.map(([name, color], i) => (
                      <button
                        type="button"
                        key={i}
                        aria-pressed={i === shade}
                        aria-label={name}
                        title={name}
                        onClick={() => {
                          choose(i);
                        }}
                        style={{ "--tone": color } as React.CSSProperties}
                      />
                    ))}
                  </div>
                  <span key={shade} aria-live="polite">
                    {shades[shade][0]}
                  </span>
                </div>
                <a className="gold" href="#quote">
                  {quote}
                  <Icon />
                </a>
                <a className="under" href="#work">
                  {nav[3][1]} <Icon name="down" />
                </a>
              </div>
              <div className="base">
                <a href={map} target="_blank" rel="noreferrer">
                  <Icon name="pin" />
                  {t(
                    "Rekaz Industrial Area, Al Khobar",
                    "صناعية ركاز، الخبر",
                    "Zone industrielle de Rekaz, Al Khobar",
                  )}
                </a>
                <a className="scroll" href="#services" aria-label={nav[1][1]}>
                  <Icon name="down" />
                </a>
                <a href={ig} target="_blank" rel="noreferrer" dir="ltr">
                  <Icon name="ig" /> special.colorr
                </a>
              </div>
            </section>
            <section id="services" className="split pad">
              <div>
                <small>01 / SPECIAL COLOR</small>
                <h2>{nav[1][1]}</h2>
                <p>
                  {t(
                    "From a single panel to a whole new color.",
                    "من إصلاح قطعة واحدة إلى تغيير لون السيارة بالكامل.",
                    "D’un seul panneau à un changement de teinte complet.",
                  )}
                </p>
                <div className="craft" aria-hidden="true">
                  <div
                    key={service}
                    style={{
                      backgroundPosition:
                        (service % 2 ? "100%" : "0%") +
                        " " +
                        (service > 1 ? "100%" : "0%"),
                    }}
                  />
                  <span dir="ltr">0{service + 1} / 04</span>
                </div>
              </div>
              <div>
                {services.map(([name, description], i) => (
                  <details
                    onToggle={(e) => {
                      if (e.currentTarget.open) setService(i);
                    }}
                    key={i}
                    name="service"
                    open={i === 0}
                  >
                    <summary>
                      <span>0{i + 1}</span>
                      {name}
                      <b />
                    </summary>
                    <p>{description}</p>
                    <a
                      className="under"
                      href="#quote"
                      onClick={() => select(i)}
                    >
                      {quote}
                      <Icon />
                    </a>
                    <a className="more" href={"/services/" + paths[i]}>
                      {t("Service details", "تفاصيل الخدمة", "En savoir plus")}{" "}
                      ↗
                    </a>
                  </details>
                ))}
                <p className="note">
                  {t(
                    "Paint warranty from five years. Confirm coverage for your vehicle with the workshop.",
                    "ضمان الدهان يبدأ من خمس سنوات. استفسر من الورشة عن التغطية المناسبة لسيارتك.",
                    "Garantie peinture à partir de cinq ans. Confirmez les conditions avec l’atelier.",
                  )}
                </p>
              </div>
            </section>
            <section id="results" className="pad">
              <small>02 / SPECIAL COLOR</small>
              <div className="row">
                <h2>{t("Before & after", "قبل وبعد", "Avant / Après")}</h2>
                <p>
                  {t(
                    "Drag to compare · Illustrative example",
                    "اسحب للمقارنة · مثال توضيحي",
                    "Faites glisser pour comparer · Illustration",
                  )}
                </p>
              </div>
              <div
                className="compare"
                dir="ltr"
                style={{ "--at": slide + "%" } as React.CSSProperties}
              >
                <div className="damage" />
                <span>{t("Before", "قبل", "Avant")}</span>
                <span>{t("After", "بعد", "Après")}</span>
                <i>
                  <Icon name="slide" />
                </i>
                <input
                  aria-label={t("Before & after", "قبل وبعد", "Avant / Après")}
                  type="range"
                  min={0}
                  max={100}
                  value={slide}
                  onChange={(e) => setSlide(+e.target.value)}
                />
              </div>
            </section>
          </>
        )}
        {(home || page === "work") && (
          <section id="work" className="pad">
            <small>03 / @SPECIAL.COLORR</small>
            <div className="row">
              {home ? <h2>{nav[3][1]}</h2> : <h1>{nav[3][1]}</h1>}
              {home && (
                <div dir="ltr" className="buttons">
                  {[-1, 1].map((n) => (
                    <button
                      key={n}
                      onClick={() => move(ar ? -n : n)}
                      aria-label={
                        n === 1
                          ? t("Right", "يمين", "Droite")
                          : t("Left", "يسار", "Gauche")
                      }
                    >
                      <Icon name={n === 1 ? "next" : "prev"} />
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div
              ref={gallery}
              className="gallery"
              onScroll={(e) => {
                const el = e.currentTarget;
                setProgress(
                  Math.abs(el.scrollLeft) /
                    Math.max(1, el.scrollWidth - el.clientWidth),
                );
              }}
            >
              {reels.map((id, i) => (
                <button key={id} onClick={() => open(i)}>
                  <img loading="lazy" src={"/reels/" + id + ".jpg"} alt="" />
                  <strong>
                    {labels[i]}
                    <Icon />
                  </strong>
                </button>
              ))}
            </div>
            {home && (
              <>
                <div className="rail">
                  <i style={{ width: 24 + 76 * progress + "%" }} />
                </div>
                <a className="under moreWork" href="/work">
                  {t("View all projects", "كل الأعمال", "Tous les projets")} ↗
                </a>
              </>
            )}
            <dialog
              ref={dialog}
              onTouchStart={(e) => (startX.current = e.touches[0].clientX)}
              onTouchEnd={(e) => {
                const dx = e.changedTouches[0].clientX - startX.current;
                if (Math.abs(dx) > 55) change(dx > 0 ? -1 : 1);
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight" || e.key === "ArrowLeft")
                  change(e.key === "ArrowRight" ? 1 : -1);
              }}
              onClick={(e) => {
                if (e.target === dialog.current) dialog.current.close();
              }}
            >
              <button
                className="x"
                aria-label={close}
                onClick={() => dialog.current?.close()}
              >
                <Icon name="close" />
              </button>
              <a
                href={ig + "reel/" + reels[selected] + "/"}
                target="_blank"
                rel="noreferrer"
              >
                <img
                  key={selected}
                  src={"/reels/" + reels[selected] + ".jpg"}
                  alt={labels[selected]}
                />
                <strong>
                  {t(
                    "Play on Instagram",
                    "شاهد الفيديو على إنستغرام",
                    "Voir sur Instagram",
                  )}
                  <Icon />
                </strong>
              </a>
              <div className="buttons" dir="ltr">
                <button
                  aria-label={t("Previous", "السابق", "Précédent")}
                  onClick={() => change(-1)}
                >
                  <Icon name="prev" />
                </button>
                {selected + 1} / 10
                <button
                  aria-label={t("Next", "التالي", "Suivant")}
                  onClick={() => change(1)}
                >
                  <Icon name="next" />
                </button>
              </div>
            </dialog>
          </section>
        )}
        {(home || page === "estimate") && (
          <section id="quote" className="split pad">
            <div>
              <small>04 / SPECIAL COLOR</small>
              {home ? <h2>{quote}</h2> : <h1>{quote}</h1>}
              <p>
                {t(
                  "Enter your vehicle details. Attach a wide shot and a close-up of the damage in WhatsApp before sending. Final pricing follows inspection.",
                  "أدخل بيانات سيارتك، ثم أرفق صورة كاملة وأخرى قريبة للضرر في واتساب قبل الإرسال. يتحدد السعر النهائي بعد المعاينة.",
                  "Indiquez votre véhicule puis joignez une vue générale et un gros plan du dommage dans WhatsApp. Le tarif final dépend de l’inspection.",
                )}
              </p>
              <div className="finish">
                <div style={{ filter: shades[shade][2] }} />
                <span>
                  {services[choice][0]}
                  {picked && <> · {shades[shade][0]}</>}
                  <br />
                  <b dir="auto">{car}</b>
                </span>
                {picked && (
                  <button
                    type="button"
                    aria-label={t(
                      "Remove shade",
                      "حذف اللون",
                      "Supprimer la teinte",
                    )}
                    onClick={() => {
                      setPicked(false);
                      sessionStorage.removeItem("sc-tone");
                      setShade(0);
                    }}
                  >
                    ×
                  </button>
                )}
              </div>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                window.open(
                  "https://wa.me/" + phone + "?text=" + encodeURIComponent(msg),
                  "_blank",
                  "noopener,noreferrer",
                );
              }}
            >
              <label>
                {t("Service", "الخدمة", "Prestation")}
                <select
                  value={choice}
                  onChange={(e) => select(+e.target.value)}
                >
                  {services.map(([n], i) => (
                    <option key={i} value={i}>
                      {n}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                {t(
                  "Vehicle and year",
                  "نوع السيارة وسنة الصنع",
                  "Véhicule et année",
                )}
                <input
                  required
                  pattern=".*\S.*"
                  maxLength={90}
                  value={car}
                  onChange={(e) => setCar(e.target.value)}
                  placeholder={t(
                    "Lexus ES 2023",
                    "لكزس ES 2023",
                    "Lexus ES 2023",
                  )}
                />
              </label>
              <label>
                {t(
                  "Details (optional)",
                  "تفاصيل إضافية (اختياري)",
                  "Précisions (facultatif)",
                )}
                <textarea
                  maxLength={500}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder={t(
                    "Which panel or color?",
                    "ما الجزء المتضرر أو اللون المطلوب؟",
                    "Quel panneau ou quelle teinte ?",
                  )}
                />
              </label>
              <button className="gold">
                <Icon name="chat" />
                {t(
                  "Continue on WhatsApp",
                  "متابعة عبر واتساب",
                  "Continuer sur WhatsApp",
                )}
              </button>
            </form>
          </section>
        )}
        {(home || page === "visit") && (
          <section id="visit" className="split pad">
            <div>
              <small>05 / AL KHOBAR</small>
              {home ? (
                <h2>{nav[4][1]}</h2>
              ) : (
                <h1>{t("Visit us", "زر الورشة", "À l’atelier")}</h1>
              )}
              <p>
                {t(
                  "15th Street, Rekaz Industrial Area, Al Khobar",
                  "شارع الخامس عشر، صناعية ركاز، الخبر",
                  "15ᵉ rue, zone industrielle de Rekaz, Al Khobar",
                )}
                <br />
                {t(
                  "Saturday–Thursday · 8 am–8 pm",
                  "السبت – الخميس · ٨ صباحًا – ٨ مساءً",
                  "Samedi–jeudi · 8 h – 20 h",
                )}
                <br />
                {t(
                  "Closed Friday · Call before visiting",
                  "الجمعة مغلق · اتصل للتأكد قبل الزيارة",
                  "Fermé le vendredi · Appelez avant de venir",
                )}
              </p>
              <a className="tel" dir="ltr" href={"tel:+" + phone}>
                +966 55 775 5601
              </a>
              <a className="gold" href={map} target="_blank" rel="noreferrer">
                {t("Directions", "الاتجاهات", "Itinéraire")}
                <Icon />
              </a>
              <p className="mapnote">
                {t(
                  "Building heights are approximate.",
                  "ارتفاعات المباني تقريبية.",
                  "Hauteurs des bâtiments approximatives.",
                )}
              </p>
            </div>
            <Location />
          </section>
        )}
        {!home && (
          <div className="journey">
            {page !== "estimate" && <a href="/estimate">{quote} ↗</a>}
            {page !== "work" && <a href="/work">{nav[3][1]} ↗</a>}
            {page !== "visit" && <a href="/visit">{nav[4][1]} ↗</a>}
            {page !== "colors" && <a href="/colors">{nav[2][1]} ↗</a>}
          </div>
        )}
      </main>
      <footer>
        <Brand />
        <span>© Special Color 2026</span>
        <a href={ig}>
          Instagram <Icon />
        </a>
        <a href={"https://wa.me/" + phone}>
          {contact} <Icon />
        </a>
        <a className="up" href="#top" aria-label={nav[0][1]}>
          <Icon name="down" />
        </a>
      </footer>
    </>
  );
}
