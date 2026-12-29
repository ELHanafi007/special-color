import { useText } from "../language";
export const paths = [
  "body-repair",
  "paint-matching",
  "scratch-repair",
  "full-respray",
];
export function Services({
  items,
  index,
  quote,
  select,
}: {
  items: string[][];
  index: number;
  quote: string;
  select: (i: number) => void;
}) {
  const t = useText();
  const tips = [
    [
      t(
        "Photograph the whole side of the vehicle, then take a second shot along the panel so the dent is visible in the reflections.",
        "صوّر جانب السيارة بالكامل، ثم التقط صورة بزاوية جانبية تُظهر عمق الانبعاج في انعكاس الضوء.",
        "Photographiez le côté entier puis prenez une vue rasante pour révéler la bosse dans les reflets.",
      ),
      t(
        "Tell us if a door, hood or trunk has become hard to close. An inspection will show whether adjacent panels need attention.",
        "اذكر إذا صار إغلاق الباب أو الكبوت أو الشنطة صعبًا. المعاينة توضح إن كانت الأجزاء المجاورة تحتاج إلى إصلاح.",
        "Signalez toute difficulté à fermer une porte, le capot ou le coffre. Un contrôle permettra d’évaluer les panneaux voisins.",
      ),
    ],
    [
      t(
        "Send a daylight photo showing both the panel to be painted and the original finish beside it. Avoid filters and flash.",
        "أرسل صورة في ضوء النهار تجمع القطعة المطلوب دهانها والطلاء الأصلي بجانبها، من دون فلاتر أو فلاش.",
        "En lumière naturelle, cadrez la pièce à peindre et la teinte d’origine juste à côté, sans filtre ni flash.",
      ),
      t(
        "If you have the paint code, include it with your request. Mention previous repainting so the workshop can compare the current finish in person.",
        "أرفق رمز اللون إن توفر واذكر أي دهان سابق، ليقارن الفريق الدرجة الحالية على الطبيعة.",
        "Indiquez le code peinture si vous le connaissez, ainsi que les retouches précédentes. La teinte sera comparée sur place.",
      ),
    ],
    [
      t(
        "Show where the mark starts and ends. Add a close-up with a familiar object nearby for scale.",
        "أظهر بداية الخدش ونهايته، وأرفق صورة قريبة بجانبه قطعة نقدية لتوضيح حجمه.",
        "Montrez les deux extrémités de la rayure et ajoutez un gros plan avec une pièce de monnaie pour donner l’échelle.",
      ),
      t(
        "Mention any chipped paint or exposed metal. The workshop can then assess whether polishing, a local repair or repainting is appropriate.",
        "اذكر وجود تقشر أو معدن مكشوف. بعد المعاينة يتضح إن كان الخدش يحتاج تلميعًا أو معالجة موضعية أو دهانًا.",
        "Précisez si la peinture s’écaille ou si le métal est visible. L’atelier évaluera si un polissage, une retouche ou une remise en peinture convient.",
      ),
    ],
    [
      t(
        "Take a photo of each side, the hood and the roof. Include a reference image if you’re considering a new shade.",
        "صوّر السيارة من كل الجهات مع الكبوت والسقف، وأرفق صورة مرجعية إذا كنت تفكّر في لون جديد.",
        "Photographiez chaque côté, le capot et le toit. Joignez une référence si vous envisagez une nouvelle teinte.",
      ),
      t(
        "Specify whether you want the original color or a change, and whether door jambs are included. Confirm the finish and warranty with the team.",
        "وضّح إذا كنت ترغب في تجديد اللون الأصلي أو تغييره، وهل يشمل العمل حواف الأبواب الداخلية. اتفق مع الفريق على التشطيب والضمان.",
        "Précisez si vous gardez la couleur d’origine et si les entrées de porte sont à inclure. Confirmez la finition et la garantie avec l’équipe.",
      ),
    ],
  ];
  const art = (i: number) => (
    <div
      className="sample"
      aria-hidden
      style={{
        backgroundPosition:
          (i % 2 ? "100%" : "0%") + " " + (i > 1 ? "100%" : "0%"),
      }}
    />
  );
  const all = t("All services", "كل الخدمات", "Toutes les prestations");
  if (index < 0)
    return (
      <section className="directory">
        <small>SPECIAL COLOR / 01 — 04</small>
        <h1>{t("Services", "خدماتنا", "Services")}</h1>
        <div className="tiles">
          {items.map(([name, desc], i) => (
            <a key={i} href={"/services/" + paths[i]}>
              {art(i)}
              <div>
                <small>0{i + 1} / 04</small>
                <h2>{name} ↗</h2>
                <p>{desc}</p>
              </div>
            </a>
          ))}
        </div>
      </section>
    );
  const next = (index + 1) % 4;
  return (
    <article className="detail">
      <div className="feature">
        {art(index)}
        <div>
          <a className="back" href="/services">
            {all} / 0{index + 1}
          </a>
          <h1>{items[index][0]}</h1>
          <p>{items[index][1]}</p>
          <a className="gold" href="/estimate" onClick={() => select(index)}>
            {quote} ↗
          </a>
        </div>
      </div>
      <div className="guide">
        {tips[index].map((p, i) => (
          <div key={p}>
            <small>0{i + 1}</small>
            <h2>
              {i
                ? t("What to mention", "ماذا تذكر للفريق؟", "Précisions utiles")
                : t("What to photograph", "ماذا تصوّر؟", "Photos à fournir")}
            </h2>
            <p>{p}</p>
          </div>
        ))}
      </div>
      <a className="nextService" href={"/services/" + paths[next]}>
        {art(next)}
        <div>
          <small>
            {t("Next service", "الخدمة التالية", "Prestation suivante")}
          </small>
          <h2>{items[next][0]} ↗</h2>
        </div>
      </a>
    </article>
  );
}
