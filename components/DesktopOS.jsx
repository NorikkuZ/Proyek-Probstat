"use client";

import { useCallback, useEffect, useState } from "react";
import { KATEGORI, MATERI } from "@/data/materi";
import { SOAL } from "@/data/soal";
import IntroScreen from "./IntroScreen";
import SimulasiWindow from "./SimulasiWindow";
import {
  SvgBebekKuis,
  SvgBrandLogo,
  SvgBungaTanya,
  SvgIkonGabungan,
  SvgMrComputer,
  SvgTrukKecil,
  WinBar,
  formatMateriHtml,
  renderDisplayMath,
  renderInlineMath,
} from "./PixelAssets";

const temaBar = ["bar-yellow", "bar-pink", "bar-blue", "bar-mint"];
const huruf = "ABCD";

const acak = (arr) => {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const katNama = (id) => (KATEGORI.find((k) => k.id === id) || {}).nama || id;

const formatWaktu = (detik) => {
  const d = Math.round(detik);
  return (
    String(Math.floor(d / 60)).padStart(2, "0") +
    ":" +
    String(d % 60).padStart(2, "0")
  );
};

function parseHash(hashStr) {
  const clean = (hashStr || "").replace(/^#/, "");
  const parts = clean.split("/");
  const page = parts[1] || "";
  const arg = parts[2] || "";
  if (["", "materi", "simulasi", "latihan"].includes(page)) {
    return { page, arg };
  }
  return { page: "", arg: "" };
}

export default function DesktopOS() {
  const [introVisible, setIntroVisible] = useState(true);
  const [introReopenKey, setIntroReopenKey] = useState(0);
  const [introManual, setIntroManual] = useState(false);

  const [routeState, setRouteState] = useState({ page: "", arg: "" });
  const [clock, setClock] = useState("12:00");

  const [quiz, setQuiz] = useState(null);
  const [quizResult, setQuizResult] = useState(null);
  const [elapsed, setElapsed] = useState(0);

  const navigate = useCallback((targetHash) => {
    setQuiz(null);
    setQuizResult(null);
    setElapsed(0);
    if (typeof window !== "undefined") {
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      } else {
        setRouteState(parseHash(targetHash));
      }
      window.scrollTo(0, 0);
    }
  }, []);

  useEffect(() => {
    const syncFromHash = () => {
      setQuiz(null);
      setQuizResult(null);
      setElapsed(0);
      setRouteState(parseHash(window.location.hash));
      window.scrollTo(0, 0);
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  useEffect(() => {
    const updateClock = () => {
      const d = new Date();
      setClock(
        String(d.getHours()).padStart(2, "0") +
          ":" +
          String(d.getMinutes()).padStart(2, "0")
      );
    };
    updateClock();
    const id = setInterval(updateClock, 10000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!quiz || quizResult) return;
    const id = setInterval(() => {
      setElapsed((Date.now() - quiz.t0) / 1000);
    }, 1000);
    return () => clearInterval(id);
  }, [quiz, quizResult]);

  const bukaIntro = () => {
    setIntroManual(true);
    setIntroVisible(true);
    setIntroReopenKey((k) => k + 1);
  };

  const mulaiKuis = (kat) => {
    let pool = acak(kat === "gabungan" ? SOAL : SOAL.filter((s) => s.kat === kat));
    if (kat === "gabungan") pool = pool.slice(0, 15);
    const list = pool.map((s) => ({
      tanya: s.tanya,
      jelas: s.jelas,
      opts: acak(s.opsi.map((t, i) => ({ t, ok: i === s.benar }))),
    }));
    setQuiz({ kat, i: 0, t0: Date.now(), ans: pool.map(() => null), list });
    setQuizResult(null);
    setElapsed(0);
    window.scrollTo(0, 0);
  };

  const selesaiKuis = () => {
    if (!quiz) return;
    const kosong = quiz.ans.filter((a) => a === null).length;
    if (
      kosong &&
      !window.confirm(
        `Masih ada ${kosong} soal yang belum dijawab. Tetap kumpulkan?`
      )
    ) {
      return;
    }
    const durasi = (Date.now() - quiz.t0) / 1000;
    const benar = quiz.list.filter(
      (s, n) => quiz.ans[n] !== null && s.opts[quiz.ans[n]].ok
    ).length;
    const total = quiz.list.length;
    const salah = total - benar - kosong;
    const skor = Math.round((benar / total) * 100);
    setQuizResult({ durasi, benar, salah, kosong, skor });
    window.scrollTo(0, 0);
  };

  const page = routeState.page;

  const renderBeranda = () => (
    <>
      <section className="hero">
        <WinBar judul="MR_PROBSTAT_WELCOME.EXE" tema="bar-yellow" />
        <div className="win-body hero-grid">
          <div className="hero-copy">
            <div className="speech-bubble">
              Halo teman-teman! Yuk belajar sambil bermain di dunia{" "}
              <b>STATPEL</b>!
            </div>
            <h1>Catatan &amp; Simulasi Probabilitas dan Statistika</h1>
            <p>
              Kumpulan ringkasan materi dari peluang dasar hingga distribusi kontinu, dilengkapi simulasi interaktif untuk menguji parameter secara langsung serta latihan soal mandiri.
            </p>
            <div className="hero-actions">
              <a
                className="btn"
                href="#/materi"
                onClick={(e) => {
                  e.preventDefault();
                  navigate("#/materi");
                }}
              >
                Mulai Belajar
              </a>{" "}
              <a
                className="btn alt"
                href="#/latihan"
                onClick={(e) => {
                  e.preventDefault();
                  navigate("#/latihan");
                }}
              >
                Latihan Soal
              </a>
            </div>
          </div>
          <div className="hero-stage" aria-hidden="true">
            <div className="vapor-screen">
              <div className="vapor-sun" />
              <div className="vapor-mt" />
              <div className="vapor-grid" />
              <div className="mascot-wrap">
                <SvgMrComputer />
              </div>
            </div>
            <div className="player-controls">
              <span>&lt;&lt;</span>
              <span>PLAY</span>
              <span>||</span>
              <span>&gt;&gt;</span>
            </div>
          </div>
        </div>
      </section>

      <section className="stats">
        <div>
          <WinBar judul="MODUL_BELAJAR.DAT" tema="bar-pink" />
          <div className="win-body">
            <b>{MATERI.length}</b>
            <span>Materi</span>
          </div>
        </div>
        <div>
          <WinBar judul="BANK_KUIS.DAT" tema="bar-mint" />
          <div className="win-body">
            <b>{SOAL.length}</b>
            <span>Latihan Soal</span>
          </div>
        </div>
        <div>
          <WinBar judul="FOLDER_TOPIK.SYS" tema="bar-blue" />
          <div className="win-body">
            <b>{KATEGORI.length}</b>
            <span>Kategori</span>
          </div>
        </div>
      </section>

      <div className="section-banner">
        <SvgBungaTanya />
        <div>
          <h2 className="judul-bagian">Kategori Pembelajaran</h2>
          <p className="banner-sub">
            Klik salah satu folder program di bawah untuk membuka petualangan materi!
          </p>
        </div>
      </div>

      <section className="grid">
        {KATEGORI.map((k, idx) => {
          const pertama = MATERI.find((m) => m.kat === k.id);
          const href = `#/materi/${pertama.id}`;
          return (
            <a
              key={k.id}
              className="card kat"
              href={href}
              onClick={(e) => {
                e.preventDefault();
                navigate(href);
              }}
            >
              <WinBar judul={`FOLDER_0${idx + 1}.DIR`} tema={temaBar[idx % 4]} />
              <div className="win-body">
                <div
                  className="ikon"
                  dangerouslySetInnerHTML={{ __html: k.ikon }}
                />
                <h3>{k.nama}</h3>
                <p>{k.desk}</p>
                <small>
                  {MATERI.filter((m) => m.kat === k.id).length} materi ·{" "}
                  {SOAL.filter((s) => s.kat === k.id).length} soal
                </small>
              </div>
            </a>
          );
        })}
      </section>
    </>
  );

  const renderMateri = () => {
    const idx = Math.max(
      0,
      MATERI.findIndex((m) => m.id === routeState.arg)
    );
    const m = MATERI[idx];
    const prev = MATERI[idx - 1];
    const next = MATERI[idx + 1];

    return (
      <section className="materi-wrap">
        <aside className="sidebar">
          <WinBar judul="FOLDER_MATERI.DIR" tema="bar-blue" />
          <div className="win-body">
            {KATEGORI.map((k) => (
              <div key={k.id}>
                <h4>
                  <span dangerouslySetInnerHTML={{ __html: k.ikon }} />{" "}
                  <span>{k.nama}</span>
                </h4>
                {MATERI.filter((x) => x.kat === k.id).map((x) => (
                  <a
                    key={x.id}
                    href={`#/materi/${x.id}`}
                    className={x.id === m.id ? "aktif" : ""}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`#/materi/${x.id}`);
                    }}
                  >
                    {x.judul}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </aside>

        <article className="card isi">
          <WinBar
            judul={`BUKU_PINTAR.DOC - ${m.id.toUpperCase()}`}
            tema="bar-yellow"
          />
          <div className="win-body">
            <span className="badge">{katNama(m.kat)}</span>
            <h1>{m.judul}</h1>
            <h3>Penjelasan</h3>
            <div dangerouslySetInnerHTML={{ __html: formatMateriHtml(m.isi) }} />
            <h3>Rumus Utama</h3>
            {m.rumus.map((r, i) => (
              <div
                key={i}
                className="rumus"
                dangerouslySetInnerHTML={{ __html: renderDisplayMath(r) }}
              />
            ))}
            <h3>Contoh Soal</h3>
            <div
              dangerouslySetInnerHTML={{ __html: formatMateriHtml(m.contoh) }}
            />
            <details>
              <summary>Lihat pembahasan langkah demi langkah</summary>
              <div
                dangerouslySetInnerHTML={{ __html: formatMateriHtml(m.bahas) }}
              />
            </details>
            <div className="pager">
              {prev ? (
                <a
                  className="btn alt"
                  href={`#/materi/${prev.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`#/materi/${prev.id}`);
                  }}
                >
                  &lt;- {prev.judul}
                </a>
              ) : (
                <span />
              )}
              {next ? (
                <a
                  className="btn"
                  href={`#/materi/${next.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`#/materi/${next.id}`);
                  }}
                >
                  {next.judul} -&gt;
                </a>
              ) : (
                <a
                  className="btn"
                  href="#/latihan"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate("#/latihan");
                  }}
                >
                  Kerjakan Latihan -&gt;
                </a>
              )}
            </div>
          </div>
        </article>
      </section>
    );
  };

  const renderLatihan = () => {
    if (quiz && quizResult) {
      const { durasi, benar, salah, kosong, skor } = quizResult;
      const bintangAktif = Math.max(1, Math.round(skor / 20));
      return (
        <section className="page">
          <div className="card skor">
            <WinBar judul="SCORE_RESULT.EXE" tema="bar-pink" />
            <div className="win-body">
              <div className="star-row" aria-hidden="true">
                {[1, 2, 3, 4, 5].map((i) => (
                  <svg
                    key={i}
                    className={i <= bintangAktif ? "px-bounce" : ""}
                    viewBox="0 0 16 16"
                    width="32"
                    height="32"
                    shapeRendering="crispEdges"
                  >
                    <rect x="7" y="1" width="2" height="3" fill="#231924" />
                    <rect x="2" y="5" width="12" height="3" fill="#231924" />
                    <rect x="4" y="8" width="8" height="4" fill="#231924" />
                    <rect x="3" y="12" width="3" height="3" fill="#231924" />
                    <rect x="10" y="12" width="3" height="3" fill="#231924" />
                    <rect
                      x="7"
                      y="2"
                      width="2"
                      height="10"
                      fill={i <= bintangAktif ? "#ffea00" : "#a89ca8"}
                    />
                    <rect
                      x="3"
                      y="6"
                      width="10"
                      height="2"
                      fill={i <= bintangAktif ? "#ffea00" : "#a89ca8"}
                    />
                    <rect
                      x="5"
                      y="8"
                      width="6"
                      height="3"
                      fill={i <= bintangAktif ? "#ffbe0b" : "#8b808f"}
                    />
                    <rect
                      x="4"
                      y="11"
                      width="2"
                      height="3"
                      fill={i <= bintangAktif ? "#ffea00" : "#a89ca8"}
                    />
                    <rect
                      x="10"
                      y="11"
                      width="2"
                      height="3"
                      fill={i <= bintangAktif ? "#ffea00" : "#a89ca8"}
                    />
                  </svg>
                ))}
              </div>
              <h1>{skor}%</h1>
              <p>
                {skor >= 80
                  ? "Hasil sangat baik, materi sudah dikuasai."
                  : skor >= 60
                  ? "Cukup baik, perkuat lagi di beberapa bagian."
                  : "Pelajari kembali materinya, lalu coba ulangi."}
              </p>
              <div className="stats mini">
                <div>
                  <b>{benar}</b>
                  <span>Benar</span>
                </div>
                <div>
                  <b>{salah}</b>
                  <span>Salah</span>
                </div>
                <div>
                  <b>{kosong}</b>
                  <span>Kosong</span>
                </div>
                <div>
                  <b>{formatWaktu(durasi)}</b>
                  <span>Waktu</span>
                </div>
              </div>
              <button
                type="button"
                className="btn"
                id="ulang"
                onClick={() => mulaiKuis(quiz.kat)}
              >
                Ulangi Kuis
              </button>{" "}
              <a
                className="btn alt"
                href="#/latihan"
                id="pilih-lain"
                onClick={(e) => {
                  e.preventDefault();
                  setQuiz(null);
                  setQuizResult(null);
                }}
              >
                Pilih Kategori Lain
              </a>
            </div>
          </div>

          <h2 className="judul-bagian">Pembahasan</h2>
          {quiz.list.map((s, n) => {
            const a = quiz.ans[n];
            const ok = a !== null && s.opts[a].ok;
            const benarIdx = s.opts.findIndex((o) => o.ok);
            return (
              <div key={n} className={`card bahas ${ok ? "ok" : "no"}`}>
                <WinBar
                  judul={`PEMBAHASAN_${String(n + 1).padStart(2, "0")}.LOG [${
                    ok ? "BENAR" : "SALAH"
                  }]`}
                  tema={ok ? "bar-mint" : "bar-coral"}
                />
                <div className="win-body">
                  <p>
                    <b
                      dangerouslySetInnerHTML={{
                        __html: `${n + 1}. ${renderInlineMath(s.tanya)}`,
                      }}
                    />
                  </p>
                  <p>
                    Jawabanmu:{" "}
                    {a === null ? (
                      <i>tidak dijawab</i>
                    ) : (
                      <span
                        dangerouslySetInnerHTML={{
                          __html: `${huruf[a]}. ${renderInlineMath(s.opts[a].t)}`,
                        }}
                      />
                    )}{" "}
                    <b>({ok ? "Benar" : "Salah"})</b>
                  </p>
                  {!ok && (
                    <p>
                      Jawaban benar:{" "}
                      <b
                        dangerouslySetInnerHTML={{
                          __html: `${huruf[benarIdx]}. ${renderInlineMath(
                            s.opts[benarIdx].t
                          )}`,
                        }}
                      />
                    </p>
                  )}
                  <p
                    className="muted"
                    dangerouslySetInnerHTML={{
                      __html: renderInlineMath(s.jelas),
                    }}
                  />
                </div>
              </div>
            );
          })}
        </section>
      );
    }

    if (quiz) {
      const s = quiz.list[quiz.i];
      const judul = quiz.kat === "gabungan" ? "Kuis Gabungan" : katNama(quiz.kat);
      return (
        <section className="page kuis">
          <div className="kuis-head">
            <h2>{judul}</h2>
            <div className="timer">
              TIME: <span id="timer">{formatWaktu(elapsed)}</span>
            </div>
          </div>
          <div className="nomor">
            {quiz.list.map((_, n) => (
              <button
                key={n}
                type="button"
                className={`${n === quiz.i ? "now" : ""} ${
                  quiz.ans[n] !== null ? "jwb" : ""
                }`.trim()}
                onClick={() => setQuiz((prev) => ({ ...prev, i: n }))}
              >
                {n + 1}
              </button>
            ))}
          </div>
          <div className="card">
            <WinBar
              judul={`STAGE_${String(quiz.i + 1).padStart(2, "0")}.QIZ`}
              tema="bar-pink"
            />
            <div className="win-body">
              <p className="tanya">
                <b>
                  Soal {quiz.i + 1} dari {quiz.list.length}
                </b>
                <br />
                <span
                  dangerouslySetInnerHTML={{ __html: renderInlineMath(s.tanya) }}
                />
              </p>
              {s.opts.map((o, n) => (
                <button
                  key={n}
                  type="button"
                  className={`opsi ${quiz.ans[quiz.i] === n ? "pilih" : ""}`}
                  onClick={() =>
                    setQuiz((prev) => {
                      const nextAns = prev.ans.slice();
                      nextAns[prev.i] = n;
                      return { ...prev, ans: nextAns };
                    })
                  }
                >
                  <b>{huruf[n]}</b>{" "}
                  <span
                    dangerouslySetInnerHTML={{ __html: renderInlineMath(o.t) }}
                  />
                </button>
              ))}
            </div>
          </div>
          <div className="pager">
            <button
              type="button"
              className="btn alt"
              id="prev"
              disabled={quiz.i === 0}
              onClick={() =>
                setQuiz((prev) =>
                  prev.i > 0 ? { ...prev, i: prev.i - 1 } : prev
                )
              }
            >
              &lt;- Previous
            </button>
            {quiz.i < quiz.list.length - 1 ? (
              <button
                type="button"
                className="btn"
                id="next"
                onClick={() =>
                  setQuiz((prev) =>
                    prev.i < prev.list.length - 1
                      ? { ...prev, i: prev.i + 1 }
                      : prev
                  )
                }
              >
                Next -&gt;
              </button>
            ) : (
              <button
                type="button"
                className="btn sukses"
                id="submit"
                onClick={selesaiKuis}
              >
                Submit
              </button>
            )}
          </div>
          <p className="muted">
            <a
              href="#/latihan"
              id="batal"
              onClick={(e) => {
                e.preventDefault();
                setQuiz(null);
                setQuizResult(null);
              }}
            >
              Batalkan kuis
            </a>
          </p>
        </section>
      );
    }

    return (
      <section className="page">
        <div className="section-banner">
          <SvgBebekKuis />
          <div>
            <h1>Latihan Soal</h1>
            <p className="muted">
              Pilih kategori. Soal dan urutan pilihan jawaban diacak setiap kali kuis dimulai. Jawaban dan pembahasan ditampilkan setelah kamu menekan Submit.
            </p>
          </div>
        </div>
        <div className="grid">
          {KATEGORI.map((k, idx) => (
            <button
              key={k.id}
              type="button"
              className="card kat tombol"
              onClick={() => mulaiKuis(k.id)}
            >
              <WinBar
                judul={`GAME_KUIS_0${idx + 1}.EXE`}
                tema={temaBar[idx % 4]}
              />
              <div className="win-body">
                <div
                  className="ikon"
                  dangerouslySetInnerHTML={{ __html: k.ikon }}
                />
                <h3>{k.nama}</h3>
                <small>{SOAL.filter((s) => s.kat === k.id).length} soal</small>
              </div>
            </button>
          ))}
          <button
            type="button"
            className="card kat tombol gabungan"
            onClick={() => mulaiKuis("gabungan")}
          >
            <WinBar judul="SUPER_MIX_QUIZ.EXE" tema="bar-pink" />
            <div className="win-body">
              <div className="ikon">
                <SvgIkonGabungan />
              </div>
              <h3>Kuis Gabungan</h3>
              <small>15 soal acak dari semua materi</small>
            </div>
          </button>
        </div>
      </section>
    );
  };

  return (
    <>
      <IntroScreen
        visible={introVisible}
        reopenKey={introReopenKey}
        openedManually={introManual}
        onComplete={() => {
          setIntroVisible(false);
          setIntroManual(false);
        }}
      />

      <header className="nav">
        <a
          className="logo"
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            navigate("#/");
          }}
        >
          <SvgBrandLogo size={24} className="brand-icon" />
          <span className="brand-wordmark">
            STAT<span className="brand-accent">PEL</span>
          </span>
        </a>
        <div className="nav-kanan">
          <button
            type="button"
            className="btn-intro"
            title="Kembali ke layar pembuka truk"
            onClick={bukaIntro}
          >
            <SvgTrukKecil width={26} height={17} />
            <span>INTRO</span>
          </button>
          <nav id="menu">
            <a
              href="#/"
              className={page === "" ? "aktif" : ""}
              onClick={(e) => {
                e.preventDefault();
                navigate("#/");
              }}
            >
              Home
            </a>
            <a
              href="#/materi"
              className={page === "materi" ? "aktif" : ""}
              onClick={(e) => {
                e.preventDefault();
                navigate("#/materi");
              }}
            >
              Materi
            </a>
            <a
              href="#/simulasi"
              className={page === "simulasi" ? "aktif" : ""}
              onClick={(e) => {
                e.preventDefault();
                navigate("#/simulasi");
              }}
            >
              Simulasi
            </a>
            <a
              href="#/latihan"
              className={page === "latihan" ? "aktif" : ""}
              onClick={(e) => {
                e.preventDefault();
                navigate("#/latihan");
              }}
            >
              Latihan Soal
            </a>
          </nav>
        </div>
      </header>

      <div className="desktop-shell">
        <aside className="desktop-icons" aria-label="Shortcut Desktop">
          <a
            className={`d-icon nav-shortcut ${page === "" ? "aktif" : ""}`}
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              navigate("#/");
            }}
          >
            <div className="d-art anim-float">
              <svg
                viewBox="0 0 24 24"
                width="52"
                height="52"
                shapeRendering="crispEdges"
                aria-hidden="true"
              >
                <rect x="7" y="1" width="10" height="3" fill="#4a3f59" />
                <rect x="5" y="4" width="14" height="2" fill="#231924" />
                <rect x="3" y="6" width="18" height="12" fill="#38b6ff" />
                <rect x="4" y="7" width="16" height="10" fill="#5ce1e6" />
                <rect x="6" y="8" width="12" height="8" fill="#ffe66d" />
                <rect className="eye-blink" x="8" y="10" width="2" height="2" fill="#231924" />
                <rect className="eye-blink" x="14" y="10" width="2" height="2" fill="#231924" />
                <rect x="8" y="13" width="1" height="1" fill="#231924" />
                <rect x="9" y="14" width="6" height="1" fill="#231924" />
                <rect x="15" y="13" width="1" height="1" fill="#231924" />
                <rect x="5" y="18" width="14" height="2" fill="#4895ef" />
                <rect x="2" y="20" width="20" height="2" fill="#72efdd" />
              </svg>
            </div>
            <span>Mr. PROBSTAT</span>
          </a>

          <a
            className={`d-icon nav-shortcut ${page === "materi" ? "aktif" : ""}`}
            href="#/materi"
            onClick={(e) => {
              e.preventDefault();
              navigate("#/materi");
            }}
          >
            <div className="d-art">
              <svg
                viewBox="0 0 24 24"
                width="52"
                height="52"
                shapeRendering="crispEdges"
                aria-hidden="true"
              >
                <rect x="2" y="4" width="8" height="3" fill="#ff9f1c" />
                <rect x="2" y="7" width="20" height="14" fill="#ffbf69" />
                <rect x="4" y="6" width="16" height="5" fill="#ffffff" />
                <rect x="6" y="8" width="10" height="1" fill="#b5179e" />
                <rect x="3" y="10" width="18" height="10" fill="#ffca3a" />
                <rect x="2" y="4" width="20" height="17" fill="none" stroke="#231924" strokeWidth="1.5" />
              </svg>
            </div>
            <span>FOLDER MATERI</span>
          </a>

          <a
            className={`d-icon nav-shortcut ${page === "simulasi" ? "aktif" : ""}`}
            href="#/simulasi"
            onClick={(e) => {
              e.preventDefault();
              navigate("#/simulasi");
            }}
          >
            <div className="d-art">
              <svg
                viewBox="0 0 24 24"
                width="52"
                height="52"
                shapeRendering="crispEdges"
                aria-hidden="true"
              >
                <rect x="6" y="2" width="12" height="20" fill="#00bbf9" />
                <rect x="2" y="6" width="20" height="12" fill="#00bbf9" />
                <rect x="4" y="4" width="16" height="16" fill="#00f5d4" />
                <rect x="7" y="5" width="5" height="4" fill="#80ed99" />
                <rect x="13" y="8" width="5" height="6" fill="#57cc99" />
                <rect x="6" y="13" width="6" height="5" fill="#80ed99" />
                <rect x="7" y="8" width="7" height="7" fill="#ffffff" />
                <rect x="9" y="10" width="3" height="3" fill="#231924" />
                <rect x="4" y="15" width="4" height="3" fill="#ffbe0b" />
              </svg>
            </div>
            <span>SIMULASI.EXE</span>
          </a>

          <a
            className={`d-icon nav-shortcut ${page === "latihan" ? "aktif" : ""}`}
            href="#/latihan"
            onClick={(e) => {
              e.preventDefault();
              navigate("#/latihan");
            }}
          >
            <div className="d-art">
              <svg
                viewBox="0 0 24 24"
                width="52"
                height="52"
                shapeRendering="crispEdges"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" fill="#b5179e" />
                <rect x="4" y="4" width="16" height="16" fill="#ff70a6" />
                <rect x="11" y="5" width="2" height="3" fill="#ffea00" />
                <rect x="6" y="8" width="12" height="3" fill="#ffea00" />
                <rect x="8" y="11" width="8" height="3" fill="#ffbe0b" />
                <rect x="7" y="14" width="3" height="4" fill="#ffea00" />
                <rect x="14" y="14" width="3" height="4" fill="#ffea00" />
              </svg>
            </div>
            <span>QUIZ_GAME.EXE</span>
          </a>

          <a
            className="d-icon"
            href="#/materi/binomial"
            title="Pintasan Cepat: Distribusi Binomial"
            onClick={(e) => {
              e.preventDefault();
              navigate("#/materi/binomial");
            }}
          >
            <div className="d-art">
              <svg
                viewBox="0 0 24 24"
                width="52"
                height="52"
                shapeRendering="crispEdges"
                aria-hidden="true"
              >
                <rect x="3" y="2" width="18" height="20" fill="#8338ec" />
                <rect x="4" y="3" width="16" height="18" fill="#a9def9" />
                <rect x="6" y="3" width="12" height="8" fill="#ffffff" />
                <rect x="8" y="5" width="8" height="1" fill="#231924" />
                <rect x="8" y="7" width="8" height="1" fill="#231924" />
                <rect x="7" y="14" width="10" height="7" fill="#5e548e" />
                <rect x="11" y="15" width="3" height="5" fill="#ffffff" />
              </svg>
            </div>
            <span>FLOPPY (A:)</span>
          </a>

          <button
            type="button"
            className="d-icon d-intro"
            title="Kembali ke layar pembuka truk"
            onClick={bukaIntro}
          >
            <span className="d-art">
              <SvgTrukKecil width={58} height={39} />
            </span>
            <span>TRUK_INTRO.EXE</span>
          </button>
        </aside>

        <main id="app">
          {page === "materi"
            ? renderMateri()
            : page === "simulasi"
            ? <SimulasiWindow />
            : page === "latihan"
            ? renderLatihan()
            : renderBeranda()}
        </main>
      </div>

      <footer className="os-footer">
        <div className="footer-shell">
          <div className="footer-panel">
            <div className="footer-top-grid">
              <div className="footer-block footer-brand">
                <a
                  href="#/"
                  className="footer-logo"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate("#/");
                  }}
                >
                  <SvgBrandLogo size={28} className="brand-icon" />
                  <span className="brand-wordmark">
                    STAT<span className="brand-accent">PEL</span>
                  </span>
                </a>
                <p className="footer-tagline">
                  Belajar Probabilitas dan Statistika dengan Cara yang Lebih Interaktif.
                </p>
                <p className="footer-desc">
                  STATPEL merupakan media pembelajaran digital yang dirancang untuk membantu peserta didik memahami konsep probabilitas dan statistika melalui materi pembelajaran, simulasi interaktif, serta latihan soal yang mudah dipahami.
                </p>
              </div>

              <div className="footer-block footer-goal">
                <h2 className="footer-heading">TUJUAN PEMBELAJARAN</h2>
                <p className="footer-desc">
                  Menghadirkan pengalaman belajar Probabilitas dan Statistika yang lebih menarik, interaktif, dan mudah dipahami melalui pemanfaatan teknologi digital.
                </p>
                <p className="footer-note">
                  Digunakan sebagai media pendukung kegiatan pengajaran dan pembelajaran di{" "}
                  <strong>SMPN 3 Laguboti</strong>.
                </p>
              </div>

              <nav className="footer-block footer-nav" aria-label="Navigasi Footer">
                <h2 className="footer-heading">NAVIGASI</h2>
                <ul className="footer-nav-list">
                  <li>
                    <a
                      href="#/"
                      className={page === "" ? "aktif" : ""}
                      aria-current={page === "" ? "page" : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate("#/");
                      }}
                    >
                      Beranda
                    </a>
                  </li>
                  <li>
                    <a
                      href="#/materi"
                      className={page === "materi" ? "aktif" : ""}
                      aria-current={page === "materi" ? "page" : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate("#/materi");
                      }}
                    >
                      Materi
                    </a>
                  </li>
                  <li>
                    <a
                      href="#/simulasi"
                      className={page === "simulasi" ? "aktif" : ""}
                      aria-current={page === "simulasi" ? "page" : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate("#/simulasi");
                      }}
                    >
                      Simulasi
                    </a>
                  </li>
                  <li>
                    <a
                      href="#/latihan"
                      className={page === "latihan" ? "aktif" : ""}
                      aria-current={page === "latihan" ? "page" : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate("#/latihan");
                      }}
                    >
                      Kuis
                    </a>
                  </li>
                </ul>
              </nav>
            </div>

            <div className="footer-meta-grid">
              <div className="footer-block">
                <h2 className="footer-heading">PENGEMBANG</h2>
                <p className="footer-desc">
                  Institut Teknologi Del | Bidang pembelajaran: Probabilitas dan Statistika
                </p>
                <a
                  href="https://www.del.ac.id/"
                  className="footer-ext-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  https://www.del.ac.id/
                </a>
              </div>

              <div className="footer-block">
                <h2 className="footer-heading">REFERENSI PEMBELAJARAN</h2>
                <a
                  href="https://openstax.org/books/introductory-statistics-2e/pages/3-introduction"
                  className="footer-ext-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  OpenStax - Introductory Statistics 2e
                </a>
                <p className="footer-desc">
                  Referensi pembelajaran terbuka untuk memahami konsep dasar probabilitas dan statistika.
                </p>
              </div>

              <div className="footer-block">
                <h2 className="footer-heading">HUBUNGI KAMI</h2>
                <ul className="footer-contact-list">
                  <li>
                    <a
                      href="https://wa.me/6289508649191"
                      className="footer-contact-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        width="18"
                        height="18"
                        fill="#25D366"
                        fillRule="evenodd"
                        shapeRendering="geometricPrecision"
                        aria-hidden="true"
                      >
                        <path d="M12.04 2C6.51 2 2.02 6.49 2.02 12.02c0 1.76.46 3.48 1.34 5L2 22l5.12-1.34a9.97 9.97 0 0 0 4.92 1.3h.01c5.52 0 10.01-4.49 10.01-10.02C22.06 6.49 17.57 2 12.04 2Zm5.83 14.21c-.25.7-1.44 1.34-2 1.42-.51.08-1.16.11-1.87-.12-.43-.14-.99-.32-1.7-.63-2.99-1.29-4.94-4.3-5.09-4.5-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37.2 0 .39 0 .56.01.18.01.42-.07.66.5.25.59.84 2.04.91 2.19.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.53-.15.15-.31.31-.13.61.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.36 2.45 1.51.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.08.13.08.73-.17 1.43Z" />
                      </svg>
                      <span>Chat via WhatsApp</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="mailto:juliuspratamapurba@gmail.com"
                      className="footer-contact-link"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        width="18"
                        height="18"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        shapeRendering="geometricPrecision"
                        aria-hidden="true"
                      >
                        <rect x="3" y="5" width="18" height="14" rx="1" />
                        <path d="m3 7 9 6 9-6" />
                      </svg>
                      <span>Kirim Email</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="footer-bottom">
              <p className="footer-copy">
                &copy; 2026 STATPEL. Media Pembelajaran Probabilitas dan Statistika.
              </p>
            </div>
          </div>
        </div>
      </footer>

      <div className="os-taskbar" role="region" aria-label="Taskbar Sistem">
        <a
          href="#/"
          className="start-btn"
          onClick={(e) => {
            e.preventDefault();
            navigate("#/");
          }}
        >
          <svg
            viewBox="0 0 16 16"
            width="16"
            height="16"
            shapeRendering="crispEdges"
            aria-hidden="true"
          >
            <rect x="1" y="1" width="6" height="6" fill="#ff595e" />
            <rect x="9" y="1" width="6" height="6" fill="#8ac926" />
            <rect x="1" y="9" width="6" height="6" fill="#1982c4" />
            <rect x="9" y="9" width="6" height="6" fill="#ffca3a" />
          </svg>
          <span>START</span>
        </a>
        <div className="task-divider" />
        <div className="task-tabs">
          <a
            href="#/"
            className={`task-tab ${page === "" ? "aktif" : ""}`}
            onClick={(e) => {
              e.preventDefault();
              navigate("#/");
            }}
          >
            <svg
              viewBox="0 0 16 16"
              width="15"
              height="15"
              shapeRendering="crispEdges"
              aria-hidden="true"
            >
              <rect x="2" y="2" width="12" height="9" fill="#231924" />
              <rect x="3" y="3" width="10" height="7" fill="#4cc9f0" />
              <rect x="4" y="4" width="8" height="5" fill="#ffea00" />
              <rect x="5" y="11" width="6" height="2" fill="#231924" />
              <rect x="3" y="13" width="10" height="1" fill="#231924" />
            </svg>
            <span>Beranda</span>
          </a>
          <a
            href="#/materi"
            className={`task-tab ${page === "materi" ? "aktif" : ""}`}
            onClick={(e) => {
              e.preventDefault();
              navigate("#/materi");
            }}
          >
            <svg
              viewBox="0 0 16 16"
              width="15"
              height="15"
              shapeRendering="crispEdges"
              aria-hidden="true"
            >
              <rect x="1" y="3" width="6" height="2" fill="#ff9f1c" />
              <rect x="1" y="5" width="14" height="9" fill="#231924" />
              <rect x="2" y="6" width="12" height="7" fill="#ffca3a" />
            </svg>
            <span>Materi</span>
          </a>
          <a
            href="#/simulasi"
            className={`task-tab ${page === "simulasi" ? "aktif" : ""}`}
            onClick={(e) => {
              e.preventDefault();
              navigate("#/simulasi");
            }}
          >
            <svg
              viewBox="0 0 16 16"
              width="15"
              height="15"
              shapeRendering="crispEdges"
              aria-hidden="true"
            >
              <rect x="2" y="2" width="12" height="12" fill="#231924" />
              <rect x="3" y="3" width="10" height="10" fill="#72efdd" />
              <rect x="4" y="8" width="2" height="4" fill="#ff2a85" />
              <rect x="7" y="5" width="2" height="7" fill="#ffea00" />
              <rect x="10" y="6" width="2" height="6" fill="#3a56e4" />
            </svg>
            <span>Simulasi</span>
          </a>
          <a
            href="#/latihan"
            className={`task-tab ${page === "latihan" ? "aktif" : ""}`}
            onClick={(e) => {
              e.preventDefault();
              navigate("#/latihan");
            }}
          >
            <svg
              viewBox="0 0 16 16"
              width="15"
              height="15"
              shapeRendering="crispEdges"
              aria-hidden="true"
            >
              <rect x="7" y="1" width="2" height="3" fill="#231924" />
              <rect x="2" y="5" width="12" height="3" fill="#231924" />
              <rect x="4" y="8" width="8" height="4" fill="#231924" />
              <rect x="7" y="2" width="2" height="9" fill="#ffea00" />
              <rect x="3" y="6" width="10" height="2" fill="#ffea00" />
              <rect x="5" y="8" width="6" height="3" fill="#ff9f1c" />
            </svg>
            <span>Kuis</span>
          </a>
          <button
            type="button"
            className="task-intro"
            title="Kembali ke layar pembuka truk"
            onClick={bukaIntro}
          >
            <SvgTrukKecil width={22} height={15} />
            <span>Intro</span>
          </button>
        </div>
        <div className="task-tray">
          <span className="tray-led" title="System Ready" />
          <span id="os-clock">{clock}</span>
        </div>
      </div>
    </>
  );
}
