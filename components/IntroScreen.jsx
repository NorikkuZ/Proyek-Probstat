"use client";

import { useEffect, useRef, useState } from "react";

export default function IntroScreen({
  visible,
  reopenKey,
  openedManually,
  onComplete,
}) {
  const introRef = useRef(null);
  const timersRef = useRef([]);
  const jalanRef = useRef(false);
  const [phase, setPhase] = useState("idle");
  const [masuk, setMasuk] = useState(false);

  const bersihAntrean = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  };

  const tunda = (fn, ms) => {
    timersRef.current.push(setTimeout(fn, ms));
  };

  useEffect(() => {
    if (!visible) return;
    bersihAntrean();
    jalanRef.current = false;
    setPhase("idle");
    document.body.classList.remove("desktop-muncul");
    document.body.classList.add("intro-aktif");
    if (reopenKey > 0) {
      setMasuk(false);
      requestAnimationFrame(() => {
        setMasuk(true);
      });
      window.scrollTo(0, 0);
    }
    if (introRef.current) {
      introRef.current.focus({ preventScroll: true });
    }
    return () => {
      bersihAntrean();
    };
  }, [visible, reopenKey]);

  const bukaDesktop = () => {
    setPhase("memudar");
    document.body.classList.remove("intro-aktif");
    document.body.classList.add("desktop-muncul");
    if (openedManually && typeof window !== "undefined") {
      if (window.location.hash !== "" && window.location.hash !== "#/") {
        window.location.hash = "#/";
      }
    }
  };

  const tutup = () => {
    setPhase("idle");
    setMasuk(false);
    jalanRef.current = false;
    onComplete();
    tunda(() => {
      document.body.classList.remove("desktop-muncul");
    }, 500);
  };

  const mulai = () => {
    if (jalanRef.current || !visible) return;
    jalanRef.current = true;
    const kurangGerak =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (kurangGerak) {
      bukaDesktop();
      tunda(tutup, 300);
      return;
    }
    setPhase("fase-mesin");
    tunda(() => {
      setPhase("fase-gas");
    }, 500);
    tunda(bukaDesktop, 1100);
    tunda(tutup, 1500);
  };

  const handleKeyDown = (e) => {
    if ((e.key === "Enter" || e.key === " ") && e.target === introRef.current) {
      e.preventDefault();
      mulai();
    }
  };

  const introClass = [
    "intro",
    phase === "fase-mesin" ? "fase-mesin" : "",
    phase === "fase-gas" ? "fase-gas" : "",
    phase === "memudar" ? "memudar" : "",
    masuk ? "masuk" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      ref={introRef}
      id="intro"
      className={introClass}
      hidden={!visible}
      tabIndex={0}
      role="region"
      aria-label="Layar pembuka Stat Peluang OS. Klik di mana saja atau tekan Enter untuk mulai."
      onClick={mulai}
      onKeyDown={handleKeyDown}
    >
      <div className="intro-halftone" aria-hidden="true" />

      <svg className="awan a1" viewBox="0 0 64 24" shapeRendering="crispEdges" aria-hidden="true">
        <rect x="4" y="12" width="56" height="10" fill="#231f3a" />
        <rect x="12" y="6" width="20" height="8" fill="#231f3a" />
        <rect x="28" y="2" width="22" height="12" fill="#231f3a" />
        <rect x="46" y="8" width="14" height="6" fill="#231f3a" />
        <rect x="6" y="14" width="52" height="6" fill="#ffffff" />
        <rect x="14" y="8" width="16" height="8" fill="#ffffff" />
        <rect x="30" y="4" width="18" height="12" fill="#ffffff" />
        <rect x="48" y="10" width="10" height="6" fill="#ffffff" />
        <rect x="6" y="17" width="52" height="3" fill="#bfe3f5" />
      </svg>
      <svg className="awan a2" viewBox="0 0 64 24" shapeRendering="crispEdges" aria-hidden="true">
        <rect x="4" y="12" width="56" height="10" fill="#231f3a" />
        <rect x="12" y="6" width="20" height="8" fill="#231f3a" />
        <rect x="28" y="2" width="22" height="12" fill="#231f3a" />
        <rect x="46" y="8" width="14" height="6" fill="#231f3a" />
        <rect x="6" y="14" width="52" height="6" fill="#ffffff" />
        <rect x="14" y="8" width="16" height="8" fill="#ffffff" />
        <rect x="30" y="4" width="18" height="12" fill="#ffffff" />
        <rect x="48" y="10" width="10" height="6" fill="#ffffff" />
        <rect x="6" y="17" width="52" height="3" fill="#bfe3f5" />
      </svg>
      <svg className="awan a3" viewBox="0 0 64 24" shapeRendering="crispEdges" aria-hidden="true">
        <rect x="4" y="12" width="56" height="10" fill="#231f3a" />
        <rect x="12" y="6" width="20" height="8" fill="#231f3a" />
        <rect x="28" y="2" width="22" height="12" fill="#231f3a" />
        <rect x="46" y="8" width="14" height="6" fill="#231f3a" />
        <rect x="6" y="14" width="52" height="6" fill="#ffffff" />
        <rect x="14" y="8" width="16" height="8" fill="#ffffff" />
        <rect x="30" y="4" width="18" height="12" fill="#ffffff" />
        <rect x="48" y="10" width="10" height="6" fill="#ffffff" />
        <rect x="6" y="17" width="52" height="3" fill="#bfe3f5" />
      </svg>

      <header className="intro-top">
        <div className="intro-logo">
          <svg viewBox="0 0 24 16" width="46" height="31" shapeRendering="crispEdges" aria-hidden="true">
            <rect x="1" y="2" width="14" height="10" fill="#231f3a" />
            <rect x="2" y="3" width="12" height="8" fill="#f4f9ff" />
            <rect x="3" y="4" width="10" height="2" fill="#231f3a" />
            <rect x="3" y="7" width="7" height="3" fill="#231f3a" />
            <rect x="4" y="8" width="5" height="1" fill="#f4f9ff" />
            <rect x="15" y="5" width="8" height="7" fill="#231f3a" />
            <rect x="16" y="6" width="6" height="5" fill="#f4f9ff" />
            <rect x="16" y="6" width="4" height="2" fill="#231f3a" />
            <rect x="3" y="11" width="5" height="4" fill="#231f3a" />
            <rect x="4" y="12" width="3" height="2" fill="#f4f9ff" />
            <rect x="16" y="11" width="5" height="4" fill="#231f3a" />
            <rect x="17" y="12" width="3" height="2" fill="#f4f9ff" />
          </svg>
          <span>
            STAT PELUANG
            <br />
            OS
          </span>
        </div>
        <p className="intro-blurb">
          Yuk naik truk petualangan angka! Klik truk atau tombol apa saja di layar untuk mulai bermain dan belajar peluang.
        </p>
        <button type="button" id="intro-mulai" className="intro-badge" onClick={mulai}>
          <b>KLIK LAYAR!</b>
          <span>MULAI BELAJAR</span>
        </button>
      </header>

      <div className="intro-truk">
        <svg className="bubble" viewBox="0 0 40 42" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="2" y="0" width="36" height="34" fill="#231f3a" />
          <rect x="0" y="2" width="40" height="30" fill="#231f3a" />
          <rect x="4" y="2" width="32" height="30" fill="#ffffff" />
          <rect x="2" y="4" width="36" height="26" fill="#ffffff" />
          <rect x="22" y="32" width="14" height="4" fill="#231f3a" />
          <rect x="26" y="36" width="10" height="3" fill="#231f3a" />
          <rect x="30" y="39" width="6" height="3" fill="#231f3a" />
          <rect x="24" y="32" width="10" height="3" fill="#ffffff" />
          <rect x="28" y="35" width="6" height="3" fill="#ffffff" />
          <rect x="32" y="38" width="2" height="3" fill="#ffffff" />
          <g transform="translate(8 5)">
            <rect x="1" y="8" width="11" height="11" fill="#231f3a" />
            <rect x="2" y="9" width="9" height="9" fill="#e71d36" />
            <rect x="3" y="10" width="2" height="2" fill="#ffffff" />
            <rect x="8" y="10" width="2" height="2" fill="#ffffff" />
            <rect x="5" y="13" width="2" height="2" fill="#ffffff" />
            <rect x="3" y="15" width="2" height="2" fill="#ffffff" />
            <rect x="8" y="15" width="2" height="2" fill="#ffffff" />
            <rect x="12" y="2" width="11" height="11" fill="#231f3a" />
            <rect x="13" y="3" width="9" height="9" fill="#4cc9f0" />
            <rect x="14" y="4" width="2" height="2" fill="#ffffff" />
            <rect x="17" y="6" width="2" height="2" fill="#f7c038" />
            <rect x="20" y="9" width="2" height="2" fill="#ffffff" />
          </g>
        </svg>

        <div className="truk-body">
          <svg className="truk-svg" viewBox="0 0 128 84" shapeRendering="crispEdges" aria-hidden="true" focusable="false">
            <defs>
              <pattern id="pt-garis" width="8" height="8" patternUnits="userSpaceOnUse">
                <rect width="4" height="8" fill="#e71d36" />
                <rect x="4" width="4" height="8" fill="#ffe3a3" />
              </pattern>
              <pattern id="pt-catur" width="4" height="4" patternUnits="userSpaceOnUse">
                <rect width="2" height="2" fill="#231f3a" />
                <rect x="2" y="2" width="2" height="2" fill="#231f3a" />
              </pattern>
              <pattern id="pt-jarang" width="4" height="4" patternUnits="userSpaceOnUse">
                <rect width="2" height="2" fill="#231f3a" />
              </pattern>
            </defs>

            <rect x="12" y="81" width="106" height="2" fill="#c9dcf2" />

            <g id="t-atap">
              <rect x="38" y="2" width="18" height="24" fill="#231f3a" />
              <rect x="34" y="4" width="26" height="22" fill="#231f3a" />
              <rect x="30" y="6" width="34" height="20" fill="#231f3a" />
              <rect x="28" y="8" width="38" height="18" fill="#231f3a" />
              <rect x="26" y="10" width="42" height="16" fill="#231f3a" />
              <rect x="40" y="4" width="14" height="22" fill="#ff9f1c" />
              <rect x="36" y="6" width="22" height="20" fill="#ff9f1c" />
              <rect x="32" y="8" width="30" height="18" fill="#ff9f1c" />
              <rect x="30" y="10" width="34" height="16" fill="#ff9f1c" />
              <rect x="28" y="12" width="38" height="14" fill="#ff9f1c" />
              <rect x="40" y="4" width="8" height="2" fill="#ffc04d" />
              <rect x="36" y="6" width="6" height="2" fill="#ffc04d" />
              <rect x="32" y="8" width="4" height="2" fill="#ffc04d" />
              <rect x="62" y="12" width="4" height="14" fill="#e71d36" />
              <rect x="60" y="10" width="4" height="2" fill="#e71d36" />
              <rect x="34" y="12" width="3" height="3" fill="#ffffff" />
              <rect x="54" y="12" width="3" height="3" fill="#ffffff" />
              <rect x="44" y="16" width="3" height="3" fill="#ffffff" />
              <rect x="34" y="20" width="3" height="3" fill="#ffffff" />
              <rect x="54" y="20" width="3" height="3" fill="#ffffff" />
            </g>

            <g id="t-bak">
              <rect x="6" y="24" width="66" height="46" fill="#231f3a" />
              <rect x="8" y="26" width="62" height="42" fill="#ff9f1c" />
              <rect x="8" y="26" width="62" height="2" fill="#ffc04d" />
              <rect x="60" y="28" width="10" height="40" fill="#e71d36" />
              <rect x="66" y="28" width="4" height="40" fill="#b3122a" />
              <rect x="8" y="62" width="52" height="6" fill="#d9780f" />
              <rect x="10" y="28" width="52" height="10" fill="#231f3a" />
              <rect x="12" y="29" width="48" height="7" fill="url(#pt-garis)" />
              <rect x="12" y="36" width="48" height="1" fill="#231f3a" />
              <rect x="12" y="38" width="48" height="2" fill="#b3122a" />
              <rect x="12" y="40" width="48" height="22" fill="#231f3a" />
              <rect x="14" y="42" width="44" height="18" fill="#5a1230" />
              <rect x="20" y="46" width="10" height="6" fill="#e71d36" />
              <rect x="22" y="44" width="6" height="2" fill="#ff7a8a" />
              <rect x="42" y="46" width="10" height="6" fill="#e71d36" />
              <rect x="44" y="44" width="6" height="2" fill="#ff7a8a" />
              <rect x="14" y="54" width="44" height="6" fill="#f4f9ff" />
              <rect x="14" y="58" width="44" height="2" fill="#b8a6d9" />
              <rect x="15" y="43" width="5" height="1" fill="#ffd1dc" />
              <rect x="15" y="43" width="1" height="5" fill="#ffd1dc" />
              <rect x="3" y="58" width="5" height="8" fill="#231f3a" />
              <rect x="4" y="59" width="3" height="6" fill="#ffc04d" />
              <rect x="1" y="66" width="6" height="3" fill="#231f3a" />
            </g>

            <rect x="60" y="34" width="6" height="32" fill="url(#pt-jarang)" />
            <rect x="66" y="34" width="4" height="32" fill="url(#pt-catur)" />
            <rect x="60" y="52" width="6" height="14" fill="url(#pt-catur)" />

            <g id="t-kabin">
              <rect x="72" y="38" width="34" height="32" fill="#231f3a" />
              <rect x="104" y="50" width="22" height="20" fill="#231f3a" />
              <rect x="74" y="40" width="30" height="28" fill="#3d2662" />
              <rect x="74" y="40" width="30" height="3" fill="#7b52ab" />
              <rect x="106" y="52" width="18" height="16" fill="#3d2662" />
              <rect x="106" y="52" width="18" height="3" fill="#7b52ab" />
              <rect x="74" y="62" width="30" height="6" fill="#2c1a4a" />
              <rect x="106" y="62" width="18" height="6" fill="#2c1a4a" />
              <rect x="88" y="60" width="1" height="8" fill="#231f3a" />
              <rect x="76" y="44" width="26" height="16" fill="#231f3a" />
              <rect x="78" y="46" width="22" height="12" fill="#4a2f7a" />
              <rect x="78" y="46" width="22" height="3" fill="#6a45a5" />
              <rect x="80" y="56" width="4" height="2" fill="#c9b7f0" />
              <rect x="82" y="54" width="4" height="2" fill="#c9b7f0" />
              <rect x="84" y="52" width="4" height="2" fill="#c9b7f0" />
              <rect x="86" y="50" width="4" height="2" fill="#c9b7f0" />
              <rect x="88" y="48" width="4" height="2" fill="#c9b7f0" />
              <rect x="90" y="46" width="4" height="2" fill="#c9b7f0" />
              <rect x="90" y="56" width="3" height="2" fill="#9d84d6" />
              <rect x="92" y="54" width="3" height="2" fill="#9d84d6" />
              <rect x="94" y="52" width="3" height="2" fill="#9d84d6" />
              <rect x="96" y="50" width="3" height="2" fill="#9d84d6" />
              <rect x="98" y="48" width="2" height="2" fill="#9d84d6" />
              <rect x="96" y="47" width="2" height="2" fill="#ffffff" />
              <rect x="108" y="56" width="8" height="8" fill="#7b52ab" />
              <rect x="109" y="58" width="6" height="1" fill="#231f3a" />
              <rect x="109" y="60" width="6" height="1" fill="#231f3a" />
              <rect x="109" y="62" width="6" height="1" fill="#231f3a" />
              <rect x="118" y="54" width="6" height="6" fill="#ffe66d" />
              <rect x="120" y="55" width="2" height="4" fill="#ff9f1c" />
              <rect x="119" y="56" width="4" height="2" fill="#ff9f1c" />
              <rect x="102" y="68" width="26" height="4" fill="#231f3a" />
              <rect x="104" y="69" width="22" height="2" fill="#9aa0b4" />
            </g>
            <g id="t-glow">
              <rect x="126" y="53" width="10" height="8" fill="#ffe66d" />
              <rect x="126" y="55" width="16" height="4" fill="#fff3a8" />
            </g>

            <rect x="12" y="58" width="24" height="10" fill="#231f3a" />
            <rect x="14" y="56" width="20" height="2" fill="#231f3a" />
            <rect x="92" y="58" width="24" height="10" fill="#231f3a" />
            <rect x="94" y="56" width="20" height="2" fill="#231f3a" />

            <g transform="translate(14 60)">
              <rect x="7" y="0" width="6" height="20" fill="#231f3a" />
              <rect x="4" y="1" width="12" height="18" fill="#231f3a" />
              <rect x="2" y="3" width="16" height="14" fill="#231f3a" />
              <rect x="1" y="5" width="18" height="10" fill="#231f3a" />
              <rect x="0" y="6" width="20" height="8" fill="#231f3a" />
              <rect x="8" y="3" width="4" height="14" fill="#9aa0b4" />
              <rect x="6" y="4" width="8" height="12" fill="#9aa0b4" />
              <rect x="4" y="6" width="12" height="8" fill="#9aa0b4" />
              <rect x="3" y="7" width="14" height="6" fill="#9aa0b4" />
              <g className="sp-a">
                <rect x="9" y="4" width="2" height="12" fill="#3d2662" />
                <rect x="4" y="9" width="12" height="2" fill="#3d2662" />
              </g>
              <g className="sp-b">
                <rect x="6" y="6" width="2" height="2" fill="#3d2662" />
                <rect x="14" y="14" width="2" height="2" fill="#3d2662" />
                <rect x="14" y="6" width="2" height="2" fill="#3d2662" />
                <rect x="6" y="14" width="2" height="2" fill="#3d2662" />
                <rect x="8" y="8" width="4" height="4" fill="#3d2662" />
              </g>
              <rect x="9" y="9" width="2" height="2" fill="#f4f9ff" />
            </g>
            <g transform="translate(94 60)">
              <rect x="7" y="0" width="6" height="20" fill="#231f3a" />
              <rect x="4" y="1" width="12" height="18" fill="#231f3a" />
              <rect x="2" y="3" width="16" height="14" fill="#231f3a" />
              <rect x="1" y="5" width="18" height="10" fill="#231f3a" />
              <rect x="0" y="6" width="20" height="8" fill="#231f3a" />
              <rect x="8" y="3" width="4" height="14" fill="#9aa0b4" />
              <rect x="6" y="4" width="8" height="12" fill="#9aa0b4" />
              <rect x="4" y="6" width="12" height="8" fill="#9aa0b4" />
              <rect x="3" y="7" width="14" height="6" fill="#9aa0b4" />
              <g className="sp-a">
                <rect x="9" y="4" width="2" height="12" fill="#3d2662" />
                <rect x="4" y="9" width="12" height="2" fill="#3d2662" />
              </g>
              <g className="sp-b">
                <rect x="6" y="6" width="2" height="2" fill="#3d2662" />
                <rect x="14" y="14" width="2" height="2" fill="#3d2662" />
                <rect x="14" y="6" width="2" height="2" fill="#3d2662" />
                <rect x="6" y="14" width="2" height="2" fill="#3d2662" />
                <rect x="8" y="8" width="4" height="4" fill="#3d2662" />
              </g>
              <rect x="9" y="9" width="2" height="2" fill="#f4f9ff" />
            </g>
          </svg>
        </div>

        <svg className="puff p1" viewBox="0 0 12 10" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="3" y="0" width="6" height="10" fill="#f4f9ff" />
          <rect x="0" y="3" width="12" height="5" fill="#f4f9ff" />
          <rect x="6" y="6" width="4" height="4" fill="#c4cadb" />
        </svg>
        <svg className="puff p2" viewBox="0 0 12 10" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="3" y="0" width="6" height="10" fill="#e3e7f1" />
          <rect x="0" y="3" width="12" height="5" fill="#e3e7f1" />
          <rect x="6" y="6" width="4" height="4" fill="#aab1c6" />
        </svg>
        <svg className="puff p3" viewBox="0 0 12 10" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="3" y="0" width="6" height="10" fill="#f4f9ff" />
          <rect x="0" y="3" width="12" height="5" fill="#f4f9ff" />
          <rect x="6" y="6" width="4" height="4" fill="#c4cadb" />
        </svg>
        <svg className="puff p4" viewBox="0 0 12 10" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="3" y="0" width="6" height="10" fill="#e3e7f1" />
          <rect x="0" y="3" width="12" height="5" fill="#e3e7f1" />
          <rect x="6" y="6" width="4" height="4" fill="#aab1c6" />
        </svg>
        <i className="garis g1" />
        <i className="garis g2" />
        <i className="garis g3" />
      </div>

      <h1 className="intro-judul">
        <span className="j1">STAT PELUANG OS</span>
        <span className="j2">Belajar</span>
        <span className="j3">lebih</span>
        <span className="j4">mudah</span>
      </h1>

      <p className="intro-url">Stat Peluang OS / klik truk untuk mulai</p>

      <svg className="kilau k1" viewBox="0 0 11 11" shapeRendering="crispEdges" aria-hidden="true">
        <rect x="4" y="0" width="3" height="11" fill="#f7c038" />
        <rect x="0" y="4" width="11" height="3" fill="#f7c038" />
        <rect x="3" y="3" width="5" height="5" fill="#ffe9a8" />
      </svg>
      <svg className="kilau k2" viewBox="0 0 11 11" shapeRendering="crispEdges" aria-hidden="true">
        <rect x="4" y="0" width="3" height="11" fill="#f7c038" />
        <rect x="0" y="4" width="11" height="3" fill="#f7c038" />
        <rect x="3" y="3" width="5" height="5" fill="#ffe9a8" />
      </svg>
      <svg className="kilau k3" viewBox="0 0 11 11" shapeRendering="crispEdges" aria-hidden="true">
        <rect x="4" y="0" width="3" height="11" fill="#f7c038" />
        <rect x="0" y="4" width="11" height="3" fill="#f7c038" />
        <rect x="3" y="3" width="5" height="5" fill="#ffe9a8" />
      </svg>
    </div>
  );
}
