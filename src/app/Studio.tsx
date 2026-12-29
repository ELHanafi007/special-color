import { useState } from "react";
import { useText } from "../language";
export function Studio({
  shades,
  current,
  choose,
  quote,
}: {
  shades: string[][];
  current: number;
  choose: (i: number) => void;
  quote: string;
}) {
  const t = useText(),
    [comparison, setOther] = useState(current === 1 ? 0 : 1),
    [cut, setCut] = useState(48);
  const other = current === comparison ? (current === 1 ? 0 : 1) : comparison;
  return (
    <section className="studio">
      <div className="stage" dir="ltr">
        {[other, current].map((n, i) => (
          <img
            key={i}
            src="/paint.webp"
            alt=""
            style={{
              filter: shades[n][2],
              clipPath: i ? "inset(0 0 0 " + cut + "%)" : "none",
            }}
          />
        ))}
        <i style={{ left: cut + "%" }}>
          <b>↔</b>
        </i>
        <input
          type="range"
          aria-label={t(
            "Compare colors",
            "قارن الألوان",
            "Comparer les teintes",
          )}
          value={cut}
          onChange={(e) => setCut(+e.target.value)}
        />
      </div>
      <div>
        <small>SPECIAL COLOR / STUDIO</small>
        <h1>{t("Paint studio", "استوديو الألوان", "Studio couleur")}</h1>
        <p>
          {t(
            "Drag across the car to compare two finishes. Confirm the actual shade at the workshop.",
            "اسحب على السيارة لمقارنة لونين. الدرجات تقريبية، والاختيار النهائي في الورشة.",
            "Faites glisser le curseur pour comparer deux teintes. Confirmez la couleur réelle à l’atelier.",
          )}
        </p>
        {[current, other].map((n, i) => (
          <div key={i} className="tones">
            <div>
              {i
                ? t(
                    "Left · Compare",
                    "اليسار · للمقارنة",
                    "Gauche · Comparaison",
                  )
                : t(
                    "Right · Your choice",
                    "اليمين · اختيارك",
                    "Droite · Votre choix",
                  )}{" "}
              — <em>{shades[n][0]}</em>
            </div>
            <div className="swatches" dir="ltr">
              {shades.map(([name, tone], j) => (
                <button
                  key={j}
                  aria-label={name}
                  title={name}
                  aria-pressed={n === j}
                  style={{ "--tone": tone } as React.CSSProperties}
                  onClick={() => {
                    if (i) {
                      if (j === current) choose(other);
                      setOther(j);
                    } else {
                      if (j === other) setOther(current);
                      choose(j);
                    }
                  }}
                />
              ))}
            </div>
          </div>
        ))}
        <a className="gold" href="/estimate" onClick={() => choose(current)}>
          {quote} ↗
        </a>
      </div>
    </section>
  );
}
