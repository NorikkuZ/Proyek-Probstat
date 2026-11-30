"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Chart from "chart.js/auto";
import { SvgBungaTanya, WinBar } from "./PixelAssets";

const angka = (n, d = 4) =>
  Number.isFinite(n) ? String(+n.toPrecision(d + 1)).replace(".", ",") : "-";

const lnFak = (n) => {
  let s = 0;
  for (let i = 2; i <= n; i++) s += Math.log(i);
  return s;
};
const lnKomb = (n, k) => lnFak(n) - lnFak(k) - lnFak(n - k);

// Pendekatan numerik Abramowitz-Stegun (7.1.26) untuk fungsi error erf(x)
function erf(x) {
  const t = 1 / (1 + 0.3275911 * Math.abs(x));
  const y =
    1 -
    (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) *
      t +
      0.254829592) *
      t) *
      Math.exp(-x * x);
  return x >= 0 ? y : -y;
}

const cdfNormal = (x, mu, sd) => 0.5 * (1 + erf((x - mu) / (sd * Math.SQRT2)));
const pdfNormal = (x, mu, sd) =>
  Math.exp(-((x - mu) ** 2) / (2 * sd * sd)) / (sd * Math.sqrt(2 * Math.PI));

const DIST = {
  binomial: {
    nama: "Binomial",
    diskrit: true,
    par: [
      ["n", 10],
      ["p", 0.5],
    ],
    pmf: (x, { n, p }) =>
      Number.isInteger(x) && x >= 0 && x <= n
        ? Math.exp(lnKomb(n, x) + x * Math.log(p) + (n - x) * Math.log(1 - p))
        : 0,
    mean: ({ n, p }) => n * p,
    vari: ({ n, p }) => n * p * (1 - p),
    ok: ({ n, p }) => n >= 1 && p > 0 && p < 1,
  },
  poisson: {
    nama: "Poisson",
    diskrit: true,
    par: [["lambda", 3]],
    pmf: (x, { lambda: l }) =>
      Number.isInteger(x) && x >= 0 ? Math.exp(-l + x * Math.log(l) - lnFak(x)) : 0,
    mean: ({ lambda: l }) => l,
    vari: ({ lambda: l }) => l,
    ok: ({ lambda: l }) => l > 0,
  },
  geometrik: {
    nama: "Geometrik",
    diskrit: true,
    par: [["p", 0.25]],
    pmf: (x, { p }) =>
      Number.isInteger(x) && x >= 1 ? (1 - p) ** (x - 1) * p : 0,
    mean: ({ p }) => 1 / p,
    vari: ({ p }) => (1 - p) / (p * p),
    ok: ({ p }) => p > 0 && p < 1,
  },
  hipergeometrik: {
    nama: "Hipergeometrik",
    diskrit: true,
    par: [
      ["N", 10],
      ["K", 4],
      ["n", 3],
    ],
    pmf: (x, { N, K, n }) =>
      Number.isInteger(x) &&
      x >= 0 &&
      x <= Math.min(n, K) &&
      n - x <= N - K
        ? Math.exp(lnKomb(K, x) + lnKomb(N - K, n - x) - lnKomb(N, n))
        : 0,
    mean: ({ N, K, n }) => (n * K) / N,
    vari: ({ N, K, n }) =>
      n * (K / N) * (1 - K / N) * ((N - n) / (N - 1)),
    ok: ({ N, K, n }) => N > 1 && K >= 0 && K <= N && n >= 1 && n <= N,
  },
  seragam: {
    nama: "Seragam Kontinu",
    diskrit: false,
    par: [
      ["a", 0],
      ["b", 20],
    ],
    pdf: (x, { a, b }) => (x >= a && x <= b ? 1 / (b - a) : 0),
    cdf: (x, { a, b }) => (x <= a ? 0 : x >= b ? 1 : (x - a) / (b - a)),
    mean: ({ a, b }) => (a + b) / 2,
    vari: ({ a, b }) => (b - a) ** 2 / 12,
    ok: ({ a, b }) => b > a,
  },
  eksponensial: {
    nama: "Eksponensial",
    diskrit: false,
    par: [["lambda", 0.1]],
    pdf: (x, { lambda: l }) => (x >= 0 ? l * Math.exp(-l * x) : 0),
    cdf: (x, { lambda: l }) => (x >= 0 ? 1 - Math.exp(-l * x) : 0),
    mean: ({ lambda: l }) => 1 / l,
    vari: ({ lambda: l }) => 1 / (l * l),
    ok: ({ lambda: l }) => l > 0,
  },
  normal: {
    nama: "Normal",
    diskrit: false,
    par: [
      ["mu", 60],
      ["sigma", 10],
    ],
    pdf: (x, { mu, sigma }) => pdfNormal(x, mu, sigma),
    cdf: (x, { mu, sigma }) => cdfNormal(x, mu, sigma),
    mean: ({ mu }) => mu,
    vari: ({ sigma }) => sigma * sigma,
    ok: ({ sigma }) => sigma > 0,
  },
};

function defaultParams(key) {
  return Object.fromEntries(DIST[key].par.map(([nm, v]) => [nm, String(v)]));
}

export default function SimulasiWindow() {
  const chartsRef = useRef({});
  const s1CanvasRef = useRef(null);
  const s2CanvasRef = useRef(null);
  const s4CanvasRef = useRef(null);

  const [s1Jenis, setS1Jenis] = useState("koin");
  const [s1N, setS1N] = useState("600");
  const [s1Out, setS1Out] = useState({ err: false, text: "" });

  const [s2N, setS2N] = useState("10");
  const [s2P, setS2P] = useState("0.5");
  const [s2T, setS2T] = useState("2000");
  const [s2Out, setS2Out] = useState({ err: false, text: "" });

  const [s3Dist, setS3Dist] = useState("binomial");
  const [s3Par, setS3Par] = useState(() => defaultParams("binomial"));
  const [s3X, setS3X] = useState("2");
  const [s3Out, setS3Out] = useState({ err: false, rows: [], text: "" });

  const [s4Mu, setS4Mu] = useState("60");
  const [s4Sd, setS4Sd] = useState("10");
  const [s4A, setS4A] = useState("50");
  const [s4B, setS4B] = useState("70");
  const [s4Out, setS4Out] = useState({ err: false, text: "" });

  const pasangChart = useCallback((key, canvasEl, cfg) => {
    if (!canvasEl) return;
    if (chartsRef.current[key]) {
      chartsRef.current[key].destroy();
    }
    Chart.defaults.font.family = '"Space Grotesk", sans-serif';
    Chart.defaults.font.size = 12;
    Chart.defaults.color = "#231924";
    const opts = {
      ...(cfg.options || {}),
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { labels: { boxWidth: 14, padding: 12 } },
        ...((cfg.options && cfg.options.plugins) || {}),
      },
    };
    chartsRef.current[key] = new Chart(canvasEl, { ...cfg, options: opts });
  }, []);

  const runS1 = useCallback(
    (jenisVal, nVal) => {
      const nRaw = Number(nVal);
      if (!Number.isFinite(nRaw) || nRaw < 1) {
        setS1Out({ err: true, text: "Banyak lemparan minimal 1." });
        return;
      }
      const k = jenisVal === "koin" ? 2 : 6;
      const label = k === 2 ? ["Angka", "Gambar"] : ["1", "2", "3", "4", "5", "6"];
      const n = Math.min(200000, Math.round(nRaw));
      const hit = Array(k).fill(0);
      for (let i = 0; i < n; i++) hit[Math.floor(Math.random() * k)]++;
      pasangChart("s1", s1CanvasRef.current, {
        type: "bar",
        data: {
          labels: label,
          datasets: [
            {
              label: "Teoretis (%)",
              data: label.map(() => 100 / k),
              backgroundColor: "#5ce1e6",
              borderColor: "#231924",
              borderWidth: 2,
            },
            {
              label: "Simulasi (%)",
              data: hit.map((h) => (h / n) * 100),
              backgroundColor: "#ff70a6",
              borderColor: "#231924",
              borderWidth: 2,
            },
          ],
        },
        options: {
          scales: {
            y: { beginAtZero: true, title: { display: true, text: "Persen (%)" } },
          },
        },
      });
      setS1Out({
        err: false,
        text:
          "Hasil: " +
          label.map((l, i) => `${l} = ${hit[i]}`).join(", ") +
          ` (total ${n} lemparan)`,
      });
    },
    [pasangChart]
  );

  const runS2 = useCallback(
    (nVal, pVal, tVal) => {
      const n = Math.round(Number(nVal));
      const p = Number(pVal);
      const T = Math.round(Number(tVal));
      if (
        !(
          Number.isFinite(n) &&
          n >= 1 &&
          n <= 60 &&
          Number.isFinite(p) &&
          p > 0 &&
          p < 1 &&
          Number.isFinite(T) &&
          T >= 1 &&
          T <= 100000
        )
      ) {
        setS2Out({
          err: true,
          text: "Gunakan 1 <= n <= 60, 0 < p < 1, dan ulangan 1 sampai 100000.",
        });
        return;
      }
      const hit = Array(n + 1).fill(0);
      for (let t = 0; t < T; t++) {
        let x = 0;
        for (let i = 0; i < n; i++) if (Math.random() < p) x++;
        hit[x]++;
      }
      const xs = [...Array(n + 1).keys()];
      pasangChart("s2", s2CanvasRef.current, {
        type: "bar",
        data: {
          labels: xs,
          datasets: [
            {
              label: "Teoretis P(X=x) (%)",
              data: xs.map((x) => DIST.binomial.pmf(x, { n, p }) * 100),
              backgroundColor: "#ffca3a",
              borderColor: "#231924",
              borderWidth: 2,
            },
            {
              label: "Simulasi (%)",
              data: hit.map((h) => (h / T) * 100),
              backgroundColor: "#b5179e",
              borderColor: "#231924",
              borderWidth: 2,
            },
          ],
        },
        options: {
          scales: {
            x: {
              title: { display: true, text: "Banyak sukses (x)" },
              ticks: { autoSkip: true, maxTicksLimit: 13 },
            },
            y: { beginAtZero: true, title: { display: true, text: "Persen (%)" } },
          },
        },
      });
      const rata = hit.reduce((s, h, x) => s + h * x, 0) / T;
      setS2Out({
        err: false,
        text: `Rata-rata simulasi = ${angka(rata, 3)} | Teoretis np = ${angka(n * p, 3)}`,
      });
    },
    [pasangChart]
  );

  const runS3 = useCallback((distKey, parState, xVal) => {
    const d = DIST[distKey];
    const par = {};
    let semuaValid = true;
    d.par.forEach(([nm]) => {
      const v = Number(parState[nm]);
      if (!Number.isFinite(v)) semuaValid = false;
      par[nm] = v;
    });
    const x = Number(xVal);
    if (!semuaValid || !Number.isFinite(x) || !d.ok(par)) {
      setS3Out({
        err: true,
        rows: [],
        text: "Parameter atau nilai x tidak valid untuk distribusi ini.",
      });
      return;
    }
    let baris;
    if (d.diskrit) {
      const cdf = (v) => {
        let s = 0;
        for (let i = 0; i <= Math.floor(v) && i < 100000; i++) s += d.pmf(i, par);
        return s;
      };
      baris = [
        ["P(X = x)", d.pmf(x, par)],
        ["P(X <= x)", cdf(x)],
        ["P(X >= x)", 1 - cdf(x - 1)],
      ];
    } else {
      baris = [
        ["f(x) (kepadatan)", d.pdf(x, par)],
        ["P(X <= x)", d.cdf(x, par)],
        ["P(X > x)", 1 - d.cdf(x, par)],
      ];
    }
    baris.push(["Mean E(X)", d.mean(par)], ["Varians Var(X)", d.vari(par)]);
    setS3Out({ err: false, rows: baris, text: "" });
  }, []);

  const runS4 = useCallback(
    (muVal, sdVal, aVal, bVal) => {
      const mu = Number(muVal);
      const sd = Number(sdVal);
      const a = Number(aVal);
      const b = Number(bVal);
      if (![mu, sd, a, b].every(Number.isFinite) || !(sd > 0)) {
        setS4Out({
          err: true,
          text: "Pastikan seluruh nilai valid dan std. deviasi > 0.",
        });
        return;
      }
      if (a > b) {
        setS4Out({
          err: true,
          text: "Batas Dari (a) harus <= batas Sampai (b).",
        });
        return;
      }
      const xs = [];
      const f = [];
      const area = [];
      for (let i = 0; i <= 160; i++) {
        const x = mu - 4 * sd + i * ((8 * sd) / 160);
        xs.push(+x.toFixed(2));
        f.push(pdfNormal(x, mu, sd));
        area.push(x >= a && x <= b ? pdfNormal(x, mu, sd) : null);
      }
      pasangChart("s4", s4CanvasRef.current, {
        type: "line",
        data: {
          labels: xs,
          datasets: [
            {
              label: "Kurva normal",
              data: f,
              borderColor: "#231924",
              borderWidth: 2,
              pointRadius: 0,
              tension: 0.2,
            },
            {
              label: "Daerah a sampai b",
              data: area,
              borderColor: "#ff2a85",
              backgroundColor: "rgba(255, 112, 166, 0.5)",
              fill: "origin",
              pointRadius: 0,
              spanGaps: false,
            },
          ],
        },
        options: {
          animation: false,
          scales: { x: { ticks: { maxTicksLimit: 9 } }, y: { beginAtZero: true } },
        },
      });
      setS4Out({
        err: false,
        text: `P(${a} < X < ${b}) = ${angka(cdfNormal(b, mu, sd) - cdfNormal(a, mu, sd))}`,
      });
    },
    [pasangChart]
  );

  useEffect(() => {
    runS1("koin", "600");
    runS2("10", "0.5", "2000");
    runS3("binomial", defaultParams("binomial"), "2");
    runS4("60", "10", "50", "70");
    return () => {
      Object.values(chartsRef.current).forEach((c) => {
        if (c && typeof c.destroy === "function") c.destroy();
      });
      chartsRef.current = {};
    };
  }, [runS1, runS2, runS3, runS4]);

  useEffect(() => {
    runS4(s4Mu, s4Sd, s4A, s4B);
  }, [s4Mu, s4Sd, s4A, s4B, runS4]);

  const scrollToWin = (id) => {
    const target = document.getElementById(id);
    if (!target) return;
    const kurangiGerak =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({
      behavior: kurangiGerak ? "auto" : "smooth",
      block: "start",
    });
  };

  const activeDist = DIST[s3Dist];

  return (
    <section className="page sim-page">
      <div className="section-banner">
        <SvgBungaTanya />
        <div>
          <h1>Simulasi Peluang</h1>
          <p className="muted">
            Ubah parameter pada panel kontrol, lalu bandingkan peluang teoretis dengan hasil simulasi.
          </p>
        </div>
      </div>

      <div className="sim-nav" role="navigation" aria-label="Pintasan Modul Simulasi">
        <button type="button" className="btn alt sim-jump" onClick={() => scrollToWin("sim-win-1")}>
          1. Koin &amp; Dadu
        </button>
        <button type="button" className="btn alt sim-jump" onClick={() => scrollToWin("sim-win-2")}>
          2. Binomial
        </button>
        <button type="button" className="btn alt sim-jump" onClick={() => scrollToWin("sim-win-3")}>
          3. Kalkulator
        </button>
        <button type="button" className="btn alt sim-jump" onClick={() => scrollToWin("sim-win-4")}>
          4. Kurva Normal
        </button>
      </div>

      <div className="card" id="sim-win-1">
        <WinBar judul="SIM_01_COIN_DICE.EXE" tema="bar-yellow" />
        <div className="win-body sim-body">
          <div className="sim-head">
            <h2>1. Simulasi Koin dan Dadu</h2>
            <p className="sim-sub">
              Uji frekuensi kemunculan hasil terhadap peluang teoretis yang seragam.
            </p>
          </div>
          <div className="sim-split">
            <div className="sim-panel">
              <div className="sim-fields">
                <label htmlFor="s1-jenis">
                  Benda
                  <select
                    id="s1-jenis"
                    value={s1Jenis}
                    onChange={(e) => {
                      const next = e.target.value;
                      setS1Jenis(next);
                      runS1(next, s1N);
                    }}
                  >
                    <option value="koin">Koin (2 sisi)</option>
                    <option value="dadu">Dadu (6 sisi)</option>
                  </select>
                </label>
                <label htmlFor="s1-n">
                  Banyak lemparan
                  <input
                    id="s1-n"
                    type="number"
                    value={s1N}
                    min={1}
                    max={200000}
                    onChange={(e) => setS1N(e.target.value)}
                  />
                </label>
              </div>
              <button
                type="button"
                className="btn sim-run"
                id="s1-go"
                onClick={() => runS1(s1Jenis, s1N)}
              >
                Jalankan
              </button>
              <div id="s1-out" className="status-out" role="status" aria-live="polite">
                {s1Out.err ? <span className="salah">[!] {s1Out.text}</span> : s1Out.text}
              </div>
            </div>
            <div className="sim-stage">
              <div className="chart-box">
                <canvas ref={s1CanvasRef} id="s1-chart" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card" id="sim-win-2">
        <WinBar judul="SIM_02_BINOMIAL.EXE" tema="bar-pink" />
        <div className="win-body sim-body">
          <div className="sim-head">
            <h2>2. Simulasi Distribusi Binomial</h2>
            <p className="sim-sub">
              Bandingkan sebaran banyak sukses dari percobaan berulang terhadap rumus binomial.
            </p>
          </div>
          <div className="sim-split">
            <div className="sim-panel">
              <div className="sim-fields two-col">
                <label htmlFor="s2-n">
                  n (percobaan)
                  <input
                    id="s2-n"
                    type="number"
                    value={s2N}
                    min={1}
                    max={60}
                    onChange={(e) => setS2N(e.target.value)}
                  />
                </label>
                <label htmlFor="s2-p">
                  p (sukses)
                  <input
                    id="s2-p"
                    type="number"
                    value={s2P}
                    min={0.01}
                    max={0.99}
                    step={0.01}
                    onChange={(e) => setS2P(e.target.value)}
                  />
                </label>
                <label className="field-full" htmlFor="s2-t">
                  Banyak ulangan
                  <input
                    id="s2-t"
                    type="number"
                    value={s2T}
                    min={10}
                    max={100000}
                    onChange={(e) => setS2T(e.target.value)}
                  />
                </label>
              </div>
              <button
                type="button"
                className="btn sim-run"
                id="s2-go"
                onClick={() => runS2(s2N, s2P, s2T)}
              >
                Jalankan
              </button>
              <div id="s2-out" className="status-out" role="status" aria-live="polite">
                {s2Out.err ? <span className="salah">[!] {s2Out.text}</span> : s2Out.text}
              </div>
            </div>
            <div className="sim-stage">
              <div className="chart-box">
                <canvas ref={s2CanvasRef} id="s2-chart" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card" id="sim-win-3">
        <WinBar judul="SIM_03_CALC_DIST.EXE" tema="bar-mint" />
        <div className="win-body sim-body">
          <div className="sim-head">
            <h2>3. Kalkulator Distribusi</h2>
            <p className="sim-sub">
              Hitung nilai peluang, kumulatif, mean, dan varians untuk tujuh distribusi utama.
            </p>
          </div>
          <div className="sim-split calc-split">
            <div className="sim-panel">
              <div className="sim-fields">
                <label htmlFor="s3-d">
                  Distribusi
                  <select
                    id="s3-d"
                    value={s3Dist}
                    onChange={(e) => {
                      const nextDist = e.target.value;
                      const nextPar = defaultParams(nextDist);
                      setS3Dist(nextDist);
                      setS3Par(nextPar);
                      runS3(nextDist, nextPar, s3X);
                    }}
                  >
                    {Object.entries(DIST).map(([k, v]) => (
                      <option key={k} value={k}>
                        {v.nama}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <div className="sim-fields two-col" id="s3-par">
                {activeDist.par.map(([nm]) => (
                  <label
                    key={`${s3Dist}-${nm}`}
                    className={activeDist.par.length === 1 ? "field-full" : undefined}
                    htmlFor={`par-${nm}`}
                  >
                    {nm}
                    <input
                      id={`par-${nm}`}
                      type="number"
                      step="any"
                      value={s3Par[nm] ?? ""}
                      onChange={(e) =>
                        setS3Par((prev) => ({ ...prev, [nm]: e.target.value }))
                      }
                    />
                  </label>
                ))}
              </div>
              <div className="sim-fields">
                <label htmlFor="s3-x">
                  Nilai x
                  <input
                    id="s3-x"
                    type="number"
                    step="any"
                    value={s3X}
                    onChange={(e) => setS3X(e.target.value)}
                  />
                </label>
              </div>
              <button
                type="button"
                className="btn sim-run"
                id="s3-go"
                onClick={() => runS3(s3Dist, s3Par, s3X)}
              >
                Hitung
              </button>
            </div>
            <div className="sim-stage">
              <div id="s3-out" className="hasil" role="status" aria-live="polite">
                {s3Out.err ? (
                  <span className="salah">[!] {s3Out.text}</span>
                ) : s3Out.rows.length > 0 ? (
                  <table>
                    <tbody>
                      {s3Out.rows.map(([a, b]) => (
                        <tr key={a}>
                          <td>{a}</td>
                          <td>
                            <b>{angka(b)}</b>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card" id="sim-win-4">
        <WinBar judul="SIM_04_NORMAL_CURVE.EXE" tema="bar-blue" />
        <div className="win-body sim-body">
          <div className="sim-head">
            <h2>4. Kurva Distribusi Normal</h2>
            <p className="sim-sub">
              Visualisasikan luas daerah peluang antara batas bawah a dan batas atas b.
            </p>
          </div>
          <div className="sim-split">
            <div className="sim-panel">
              <div className="sim-fields two-col">
                <label htmlFor="s4-mu">
                  Mean (&mu;)
                  <input
                    id="s4-mu"
                    type="number"
                    step="any"
                    value={s4Mu}
                    onChange={(e) => setS4Mu(e.target.value)}
                  />
                </label>
                <label htmlFor="s4-sd">
                  Std. deviasi (&sigma;)
                  <input
                    id="s4-sd"
                    type="number"
                    step="any"
                    value={s4Sd}
                    min={0.1}
                    onChange={(e) => setS4Sd(e.target.value)}
                  />
                </label>
                <label htmlFor="s4-a">
                  Dari (a)
                  <input
                    id="s4-a"
                    type="number"
                    step="any"
                    value={s4A}
                    onChange={(e) => setS4A(e.target.value)}
                  />
                </label>
                <label htmlFor="s4-b">
                  Sampai (b)
                  <input
                    id="s4-b"
                    type="number"
                    step="any"
                    value={s4B}
                    onChange={(e) => setS4B(e.target.value)}
                  />
                </label>
              </div>
              <button
                type="button"
                className="btn sim-run"
                id="s4-go"
                onClick={() => runS4(s4Mu, s4Sd, s4A, s4B)}
              >
                Hitung
              </button>
              <div id="s4-out" className="status-out" role="status" aria-live="polite">
                {s4Out.err ? <span className="salah">[!] {s4Out.text}</span> : s4Out.text}
              </div>
            </div>
            <div className="sim-stage">
              <div className="chart-box">
                <canvas ref={s4CanvasRef} id="s4-chart" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
