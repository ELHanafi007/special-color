"use client";
import { useRef, useEffect, useState } from "react";
import type { Map as City } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { useText } from "../language";
const center: [number, number] = [50.2014604, 26.2527621];
const pose = { center, zoom: 17.25, pitch: 58, bearing: -27 };
export default function Location() {
  const t = useText(),
    box = useRef<HTMLDivElement>(null),
    view = useRef<HTMLDivElement>(null),
    city = useRef<City | null>(null);
  const [flat, setFlat] = useState(false),
    [failed, fail] = useState(false),
    [ready, setReady] = useState(false),
    [wide, setWide] = useState(false);
  const speed = () =>
    typeof window !== "undefined" &&
    matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 0
      : 900;
  useEffect(() => {
    let dead = false,
      started = false,
      interrupted = false,
      visible = false,
      loaded = false,
      timer = 0;
    const host = box.current!;
    const stop = () => {
      interrupted = true;
      city.current?.stop();
    };
    const expand = (e: KeyboardEvent) => {
      if (e.key === "Escape") setWide(false);
    };
    document.addEventListener("keydown", expand);
    function arrive() {
      if (!visible || !loaded || dead || started) return;
      started = true;
      if (!interrupted)
        city.current?.easeTo({ ...pose, duration: speed() ? 2600 : 0 });
    }
    async function init() {
      try {
        const { Map, Marker, setWorkerUrl } = await import("maplibre-gl");
        setWorkerUrl("/khobar/map-worker.mjs");
        if (dead) return;
        timer = window.setTimeout(() => {
          if (!dead && !loaded) fail(true);
        }, 12000);
        const map = (city.current = new Map({
          container: view.current!,
          center,
          zoom: 15.3,
          minZoom: 15,
          maxZoom: 19,
          maxBounds: [
            [50.169, 26.222],
            [50.234, 26.284],
          ],
          scrollZoom: false,
          attributionControl: false,
          cooperativeGestures: true,
          style: {
            version: 8,
            sources: {
              roads: { type: "geojson", data: "/khobar/roads.geojson" },
              blocks: { type: "geojson", data: "/khobar/blocks.geojson" },
            },
            layers: [
              {
                id: "ground",
                type: "background",
                paint: { "background-color": "#242322" },
              },
              {
                id: "streets",
                type: "line",
                source: "roads",
                paint: {
                  "line-color": "#756958",
                  "line-width": [
                    "interpolate",
                    ["linear"],
                    ["zoom"],
                    14,
                    1.2,
                    18,
                    22,
                  ],
                },
              },
              {
                id: "paving",
                type: "line",
                source: "roads",
                paint: {
                  "line-color": "#45413b",
                  "line-width": [
                    "interpolate",
                    ["linear"],
                    ["zoom"],
                    14,
                    1,
                    18,
                    20,
                  ],
                },
              },
              {
                id: "main",
                type: "line",
                source: "roads",
                filter: [
                  "in",
                  "kind",
                  "motorway",
                  "trunk",
                  "primary",
                  "secondary",
                  "tertiary",
                ],
                paint: {
                  "line-color": "#e1bd7b",
                  "line-width": [
                    "interpolate",
                    ["linear"],
                    ["zoom"],
                    14,
                    1,
                    18,
                    6,
                  ],
                },
              },
              {
                id: "city",
                type: "fill-extrusion",
                source: "blocks",
                paint: {
                  "fill-extrusion-color": "#918774",
                  "fill-extrusion-height": ["get", "h"],
                  "fill-extrusion-vertical-gradient": true,
                },
              },
            ],
          },
        }));
        const marker = document.createElement("div");
        marker.className = "shopPin";
        marker.textContent = "SPECIAL COLOR";
        new Marker({ element: marker, anchor: "bottom" })
          .setLngLat(center)
          .addTo(map);
        map.on("load", () => {
          if (dead) return;
          loaded = true;
          setReady(true);
          arrive();
        });
        map.on("error", (e) => {
          if (!dead && !loaded && e.error) fail(true);
        });
        map.on("pitchend", () => setFlat(map.getPitch() < 5));
      } catch {
        if (!dead) fail(true);
      }
    }
    const pre = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          pre.disconnect();
          void init();
        }
      },
      { rootMargin: "600px" },
    );
    const obs = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        arrive();
      },
      { threshold: 0.24 },
    );
    pre.observe(host);
    obs.observe(host);
    host.addEventListener("pointerdown", stop, true);
    host.addEventListener("keydown", stop, true);
    return () => {
      dead = true;
      clearTimeout(timer);
      pre.disconnect();
      obs.disconnect();
      document.removeEventListener("keydown", expand);
      host.removeEventListener("pointerdown", stop, true);
      host.removeEventListener("keydown", stop, true);
      city.current?.remove();
      city.current = null;
    };
  }, []);
  useEffect(() => {
    city.current?.resize();
  }, [wide]);
  const opts = { duration: speed() };
  return (
    <div ref={box} className={"atlas" + (wide ? " wide" : "")} dir="ltr">
      <div className="city" ref={view} hidden={failed} />
      {failed ? (
        <iframe
          loading="lazy"
          title={t("Workshop map", "خريطة الورشة", "Plan")}
          src="https://maps.google.com/maps?q=26.2527621,50.2014604&z=16&output=embed"
        />
      ) : (
        <>
          {!ready && <span className="loading">AL KHOBAR</span>}
          <div className="tools">
            <button
              aria-label={t("Zoom in", "تكبير", "Zoom avant")}
              onClick={() => city.current?.zoomIn(opts)}
            >
              +
            </button>
            <button
              aria-label={t("Zoom out", "تصغير", "Zoom arrière")}
              onClick={() => city.current?.zoomOut(opts)}
            >
              −
            </button>
            <button
              aria-label={t("Rotate", "تدوير", "Tourner")}
              onClick={() =>
                city.current?.rotateTo(city.current.getBearing() + 45, opts)
              }
            >
              ↻
            </button>
            <button
              onClick={() =>
                city.current?.easeTo({ ...opts, pitch: flat ? 58 : 0 })
              }
            >
              {flat ? "3D" : "2D"}
            </button>
            <button
              aria-label={t("Recenter", "العودة إلى الورشة", "Recentrer")}
              onClick={() => city.current?.easeTo({ ...pose, ...opts })}
            >
              ◎
            </button>
          </div>
          <div className="credit">
            <a href="https://www.openstreetmap.org/copyright">
              © OpenStreetMap
            </a>{" "}
            · <a href="https://openfreemap.org">OpenFreeMap</a> ·{" "}
            <a href="https://openmaptiles.org">OpenMapTiles</a> ·{" "}
            <a href="/khobar/license.txt">Microsoft</a>
          </div>
        </>
      )}
      <button
        className="wideBtn"
        aria-label={
          wide
            ? t("Close", "إغلاق", "Fermer")
            : t("Expand", "توسيع", "Agrandir")
        }
        onClick={() => setWide(!wide)}
      >
        {wide ? "×" : "⛶"}
      </button>
    </div>
  );
}
