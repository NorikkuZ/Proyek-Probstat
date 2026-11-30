import katex from "katex";

export function SvgBrandLogo({ size = 24, className = "" }) {
  return (
    <svg
      className={className || undefined}
      viewBox="0 0 16 16"
      width={size}
      height={size}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="5" y="0" width="6" height="2" fill="#231924" />
      <rect x="6" y="1" width="4" height="1" fill="#ffea00" />
      <rect x="1" y="2" width="14" height="10" fill="#231924" />
      <rect x="2" y="3" width="12" height="8" fill="#4cc9f0" />
      <rect x="2" y="3" width="12" height="1" fill="#72efdd" />
      <rect x="3" y="4" width="10" height="6" fill="#fff5c0" />
      <rect x="5" y="5" width="2" height="2" fill="#231924" />
      <rect x="9" y="5" width="2" height="2" fill="#231924" />
      <rect x="4" y="7" width="1" height="1" fill="#ff2a85" />
      <rect x="11" y="7" width="1" height="1" fill="#ff2a85" />
      <rect x="6" y="8" width="4" height="1" fill="#231924" />
      <rect x="4" y="12" width="8" height="1" fill="#231924" />
      <rect x="2" y="13" width="12" height="3" fill="#231924" />
      <rect x="3" y="14" width="10" height="1" fill="#ff9f1c" />
    </svg>
  );
}

export function WinBar({ judul, tema = "bar-pink" }) {
  return (
    <div className={`win-bar ${tema}`}>
      <span className="win-title">{judul}</span>
      <span className="win-ctrl" aria-hidden="true">
        <span>_</span>
        <span>□</span>
        <span>X</span>
      </span>
    </div>
  );
}

export function SvgMrComputer() {
  return (
    <svg
      className="mascot-svg px-bounce"
      viewBox="0 0 32 32"
      width="110"
      height="110"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="10" y="2" width="12" height="4" fill="#4a3f59" />
      <rect x="7" y="6" width="18" height="2" fill="#231924" />
      <rect x="5" y="8" width="22" height="15" fill="#231924" />
      <rect x="6" y="9" width="20" height="13" fill="#4cc9f0" />
      <rect x="8" y="11" width="16" height="9" fill="#ffea6c" />
      <rect className="eye-blink" x="11" y="13" width="2" height="3" fill="#231924" />
      <rect className="eye-blink" x="19" y="13" width="2" height="3" fill="#231924" />
      <rect x="10" y="16" width="2" height="1" fill="#ff70a6" />
      <rect x="20" y="16" width="2" height="1" fill="#ff70a6" />
      <rect x="12" y="17" width="1" height="1" fill="#231924" />
      <rect x="13" y="18" width="6" height="1" fill="#231924" />
      <rect x="19" y="17" width="1" height="1" fill="#231924" />
      <rect x="8" y="23" width="16" height="2" fill="#3a86ff" />
      <rect x="4" y="25" width="24" height="3" fill="#231924" />
      <rect x="5" y="26" width="22" height="1" fill="#72efdd" />
    </svg>
  );
}

export function SvgBungaTanya() {
  return (
    <svg
      className="flower-svg px-wiggle"
      viewBox="0 0 24 28"
      width="54"
      height="62"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="10" y="1" width="5" height="2" fill="#231924" />
      <rect x="14" y="3" width="2" height="2" fill="#231924" />
      <rect x="11" y="5" width="3" height="2" fill="#231924" />
      <rect x="11" y="8" width="2" height="2" fill="#231924" />
      <rect x="8" y="10" width="8" height="16" fill="#231924" />
      <rect x="4" y="13" width="16" height="10" fill="#231924" />
      <rect x="6" y="11" width="12" height="14" fill="#231924" />
      <rect x="9" y="11" width="6" height="14" fill="#ffffff" />
      <rect x="5" y="14" width="14" height="8" fill="#ffffff" />
      <rect x="7" y="12" width="10" height="12" fill="#ffffff" />
      <rect x="8" y="14" width="8" height="8" fill="#ffca3a" />
      <rect className="eye-blink" x="10" y="16" width="1" height="2" fill="#231924" />
      <rect className="eye-blink" x="13" y="16" width="1" height="2" fill="#231924" />
      <rect x="10" y="19" width="4" height="1" fill="#231924" />
    </svg>
  );
}

export function SvgBebekKuis() {
  return (
    <svg
      className="duck-svg px-bounce"
      viewBox="0 0 24 24"
      width="52"
      height="52"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" fill="#231924" />
      <rect x="3" y="3" width="18" height="18" fill="#9b5de5" />
      <rect x="9" y="4" width="2" height="3" fill="#8ac926" />
      <rect x="11" y="5" width="2" height="3" fill="#52b788" />
      <rect x="7" y="6" width="2" height="2" fill="#8ac926" />
      <rect x="7" y="8" width="8" height="7" fill="#ffea00" />
      <rect className="eye-blink" x="11" y="10" width="2" height="2" fill="#231924" />
      <rect x="14" y="11" width="5" height="3" fill="#ff7b00" />
      <rect x="5" y="15" width="12" height="5" fill="#ffca3a" />
    </svg>
  );
}

export function SvgIkonGabungan() {
  return (
    <svg
      className="px-bounce"
      viewBox="0 0 16 16"
      width="26"
      height="26"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="3" y="1" width="10" height="3" fill="#231924" />
      <rect x="4" y="2" width="8" height="6" fill="#ffea00" />
      <rect x="2" y="3" width="2" height="4" fill="#ffbe0b" />
      <rect x="12" y="3" width="2" height="4" fill="#ffbe0b" />
      <rect x="6" y="8" width="4" height="3" fill="#ff9f1c" />
      <rect x="4" y="11" width="8" height="3" fill="#b5179e" />
      <rect x="7" y="4" width="2" height="2" fill="#ffffff" />
    </svg>
  );
}

export function SvgTrukKecil({ width = 26, height = 17 }) {
  return (
    <svg
      viewBox="0 0 24 16"
      width={width}
      height={height}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="1" y="2" width="14" height="10" fill="#231f3a" />
      <rect x="2" y="3" width="12" height="8" fill="#ff9f1c" />
      <rect x="3" y="4" width="8" height="1" fill="#e71d36" />
      <rect x="3" y="5" width="8" height="4" fill="#5a1230" />
      <rect x="3" y="8" width="8" height="1" fill="#f4f9ff" />
      <rect x="12" y="3" width="2" height="8" fill="#e71d36" />
      <rect x="15" y="5" width="8" height="7" fill="#231f3a" />
      <rect x="16" y="6" width="6" height="5" fill="#3d2662" />
      <rect x="16" y="6" width="4" height="3" fill="#b9a2e8" />
      <rect x="21" y="9" width="2" height="1" fill="#ffe66d" />
      <rect x="3" y="11" width="5" height="4" fill="#231f3a" />
      <rect x="4" y="12" width="3" height="2" fill="#9aa0b4" />
      <rect x="16" y="11" width="5" height="4" fill="#231f3a" />
      <rect x="17" y="12" width="3" height="2" fill="#9aa0b4" />
    </svg>
  );
}

function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

// Render teks yang memuat blok $$...$$ atau inline $...$ menggunakan KaTeX
export function renderInlineMath(text) {
  const regex = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g;
  let result = "";
  let lastIndex = 0;
  let match;
  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      result += escapeHtml(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    const isDisplay = token.startsWith("$$");
    const expr = isDisplay ? token.slice(2, -2) : token.slice(1, -1);
    result += katex.renderToString(expr, {
      displayMode: isDisplay,
      throwOnError: false,
    });
    lastIndex = regex.lastIndex;
  }
  if (lastIndex < text.length) {
    result += escapeHtml(text.slice(lastIndex));
  }
  return result;
}

export function renderDisplayMath(latex) {
  return katex.renderToString(latex, {
    displayMode: true,
    throwOnError: false,
  });
}

export function formatMateriHtml(text) {
  return text
    .split(/\n\n+/)
    .map((block) => {
      const baris = block.split("\n");
      if (baris.every((l) => l.startsWith("- "))) {
        return (
          "<ul>" +
          baris.map((l) => `<li>${renderInlineMath(l.slice(2))}</li>`).join("") +
          "</ul>"
        );
      }
      if (baris.some((l) => l.startsWith("- "))) {
        const awal = baris
          .filter((l) => !l.startsWith("- "))
          .map(renderInlineMath)
          .join("<br>");
        const daftar = baris
          .filter((l) => l.startsWith("- "))
          .map((l) => `<li>${renderInlineMath(l.slice(2))}</li>`)
          .join("");
        return (awal ? `<p>${awal}</p>` : "") + `<ul>${daftar}</ul>`;
      }
      return `<p>${baris.map(renderInlineMath).join("<br>")}</p>`;
    })
    .join("");
}
