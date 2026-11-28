// Views for NusaData: hash router + one render function per page.
// Every page is built from the data in data.js; every button, tab, sort
// header and select on a page is wired to a real handler here.

import {
  META,
  POPULATION_BY_YEAR,
  GDP_GROWTH,
  AGE_GROUPS,
  GDP_SECTORS,
  PROVINCES,
  KEY_INDICATORS,
  EDUCATION,
  HEALTH,
  TRADE,
  SOURCES,
  SEARCH_INDEX,
} from "./data.js";
import { drawBarChart, drawLineChart, drawHBarChart, donutSvg } from "./charts.js";

const app = document.getElementById("app");
const fmt = (n, d) => n.toLocaleString("id-ID", { maximumFractionDigits: d ?? 1 });

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function kpiCards(list) {
  return `<div class="kpis">${list
    .map(
      (k) => `<article class="kpi">
        <div class="label">${esc(k.label)}</div>
        <div class="value">${esc(k.value)} <small>${esc(k.unit)}</small></div>
        <div class="delta ${k.up ? "up" : "down"}">${esc(k.change)}</div>
        <div class="note">Sumber: ${esc(k.source)} · ${esc(k.year)}</div>
      </article>`
    )
    .join("")}</div>`;
}

function srcLine(text) {
  return `<p class="src">Sumber: ${esc(text)}</p>`;
}

// ---------- Home ----------
function viewHome() {
  app.innerHTML = `
  <section class="hero">
    <h1>Statistik Indonesia, dalam satu tempat.</h1>
    <p>Penduduk, ekonomi, provinsi, pendidikan, dan kesehatan — angka resmi terbaru dengan grafik yang bisa dijelajahi, bukan sekadar tabel statis.</p>
    <div class="hero-cta">
      <a class="btn" href="#/penduduk">Lihat penduduk →</a>
      <a class="btn ghost" href="#/ekonomi">Lihat ekonomi →</a>
    </div>
    <p class="updated">Diperbarui ${esc(META.updated)} · ${esc(META.sourceNote)}</p>
  </section>

  <h2>Angka kunci hari ini</h2>
  <p class="section-sub">Delapan indikator yang paling sering dicari — masing-masing dengan tahun dan sumbernya.</p>
  ${kpiCards(KEY_INDICATORS)}

  <div class="grid2">
    <section class="card">
      <h3>Pertumbuhan penduduk 2015–2024</h3>
      <p>Dari 255,6 juta menjadi 281,6 juta jiwa dalam satu dekade.</p>
      <div class="chart-wrap"><canvas class="chart" id="homePopChart"></canvas></div>
      ${srcLine("BPS, Sensus Penduduk 2020 dan Proyeksi Penduduk 2020–2045.")}
    </section>
    <section class="card">
      <h3>Pertumbuhan ekonomi 2015–2024</h3>
      <p>Ekonomi tumbuh di atas 5% dalam tiga tahun terakhir, setelah kontraksi −2,07% pada 2020.</p>
      <div class="chart-wrap"><canvas class="chart" id="homeGdpChart"></canvas></div>
      ${srcLine("BPS, PDB Indonesia 2015–2024 (pertumbuhan riil, y-on-y).")}
    </section>
  </div>

  <div class="grid3">
    <section class="card">
      <h3>Provinsi terpadat</h3>
      <p>Jawa Barat memimpin dengan 49,9 juta jiwa — hampir 18% penduduk Indonesia.</p>
      <a class="btn small" href="#/provinsi">Buka daftar provinsi →</a>
    </section>
    <section class="card">
      <h3>Bonus demografi</h3>
      <p>68,7% penduduk berusia produktif (15–64 tahun) pada 2024 — jendela peluang hingga 2030-an.</p>
      <a class="btn small" href="#/penduduk">Lihat struktur umur →</a>
    </section>
    <section class="card">
      <h3>Kemiskinan terendah</h3>
      <p>Tingkat kemiskinan 9,03% pada Maret 2024 — terendah sepanjang sejarah pengukuran BPS.</p>
      <a class="btn small" href="#/ekonomi">Lihat ekonomi →</a>
    </section>
  </div>

  <section class="card">
    <h3>Tahukah Anda?</h3>
    <ul class="fact-list">
      <li><span class="dot">▸</span><span>DKI Jakarta adalah provinsi terpadat: 16.060 jiwa per km², lebih dari 1.200 kali lipat Papua (13 jiwa per km²).</span></li>
      <li><span class="dot">▸</span><span>Indonesia mengekspor US$264,7 miliar pada 2024 dan mencatat surplus perdagangan US$31,0 miliar.</span></li>
      <li><span class="dot">▸</span><span>98,2% penduduk sudah menjadi peserta JKN (BPJS Kesehatan) pada 2024 — 280,6 juta jiwa.</span></li>
    </ul>
  </section>`;
  drawLineChart(document.getElementById("homePopChart"), POPULATION_BY_YEAR.map((p) => ({ label: p.year, value: p.value })), { color: "#0e7c6b" });
  drawBarChart(document.getElementById("homeGdpChart"), GDP_GROWTH.map((p) => ({ label: p.year, value: p.value })), { color: "#e8a317", unit: "%" });
}

// ---------- Population ----------
function viewPenduduk() {
  app.innerHTML = `
  <p class="breadcrumb"><a href="#/">Beranda</a> / Penduduk</p>
  <div class="page-head"><h1>Penduduk Indonesia</h1>
  <p>Jumlah, pertumbuhan, dan struktur umur penduduk — dari Sensus 2020 dan proyeksi resmi BPS.</p></div>
  ${kpiCards(KEY_INDICATORS.filter((k) => ["Penduduk", "Harapan hidup"].includes(k.label)))}

  <section class="card">
    <h3>Jumlah penduduk 2015–2024</h3>
    <div class="pill-row" role="group" aria-label="Jenis grafik penduduk">
      <button class="pill" id="popLineBtn" aria-pressed="true">Grafik garis</button>
      <button class="pill" id="popBarBtn" aria-pressed="false">Grafik batang</button>
    </div>
    <div class="chart-wrap"><canvas class="chart" id="popChart"></canvas></div>
    ${srcLine("BPS, Sensus Penduduk 2020 dan Proyeksi Penduduk 2020–2045. Satuan: juta jiwa.")}
  </section>

  <div class="grid2">
    <section class="card">
      <h3>Struktur umur 2024</h3>
      <p>Indonesia masih menikmati bonus demografi: hampir 7 dari 10 penduduk berusia produktif.</p>
      ${donutSvg(AGE_GROUPS)}
      ${srcLine("BPS, Proyeksi Penduduk 2024.")}
    </section>
    <section class="card">
      <h3>Yang perlu diketahui</h3>
      <ul class="fact-list">
        <li><span class="dot">▸</span><span><strong>Pertumbuhan 2024:</strong> sekitar 1,0% per tahun — 2,9 juta jiwa bertambah dalam setahun.</span></li>
        <li><span class="dot">▸</span><span><strong>Rasio ketergantungan:</strong> 45,6 — setiap 100 penduduk produktif menanggung 46 penduduk nonproduktif.</span></li>
        <li><span class="dot">▸</span><span><strong>Median usia:</strong> 30,1 tahun — separuh penduduk berusia di bawah 30 tahun.</span></li>
        <li><span class="dot">▸</span><span><strong>Urbanisasi:</strong> 58,6% penduduk tinggal di perkotaan (2024).</span></li>
        <li><span class="dot">▸</span><span><strong>56% penduduk</strong> tinggal di Pulau Jawa, yang luasnya hanya 6,6% wilayah Indonesia.</span></li>
      </ul>
    </section>
  </div>

  <section class="card">
    <h3>Tabel: penduduk per tahun</h3>
    <div class="table-scroll"><table class="data">
      <thead><tr><th>Tahun</th><th class="num">Penduduk (juta)</th><th class="num">Tambahan (juta)</th><th class="num">Tumbuh</th></tr></thead>
      <tbody>${POPULATION_BY_YEAR.map((p, i) => {
        const prev = POPULATION_BY_YEAR[i - 1];
        const add = prev ? p.value - prev.value : null;
        const pct = prev ? ((add / prev.value) * 100).toFixed(2) : null;
        return `<tr><td>${p.year}</td><td class="num">${fmt(p.value)}</td><td class="num">${add === null ? "—" : "+" + fmt(add)}</td><td class="num">${pct === null ? "—" : "+" + pct.replace(".", ",") + "%"}</td></tr>`;
      }).join("")}</tbody>
    </table></div>
    ${srcLine("BPS, Sensus Penduduk 2020 dan Proyeksi Penduduk 2020–2045.")}
  </section>`;

  const canvas = document.getElementById("popChart");
  const points = POPULATION_BY_YEAR.map((p) => ({ label: p.year, value: p.value }));
  const lineBtn = document.getElementById("popLineBtn");
  const barBtn = document.getElementById("popBarBtn");
  const draw = (kind) => {
    if (kind === "bar") drawBarChart(canvas, points, { color: "#0e7c6b" });
    else drawLineChart(canvas, points, { color: "#0e7c6b" });
    lineBtn.setAttribute("aria-pressed", String(kind === "line"));
    barBtn.setAttribute("aria-pressed", String(kind === "bar"));
  };
  lineBtn.addEventListener("click", () => draw("line"));
  barBtn.addEventListener("click", () => draw("bar"));
  draw("line");
}

// ---------- Economy ----------
function viewEkonomi() {
  app.innerHTML = `
  <p class="breadcrumb"><a href="#/">Beranda</a> / Ekonomi</p>
  <div class="page-head"><h1>Ekonomi Indonesia</h1>
  <p>Pertumbuhan, PDB, kemiskinan, pengangguran, inflasi, dan perdagangan — angka 2024 dari BPS.</p></div>
  ${kpiCards(KEY_INDICATORS.filter((k) => ["PDB nominal", "PDB per kapita", "Tingkat kemiskinan", "Pengangguran terbuka", "Inflasi tahunan"].includes(k.label)))}

  <div class="tabs" role="tablist" aria-label="Grafik ekonomi">
    <button role="tab" id="tabGrowth" aria-selected="true">Pertumbuhan PDB</button>
    <button role="tab" id="tabSector" aria-selected="false">PDB per sektor</button>
    <button role="tab" id="tabTrade" aria-selected="false">Perdagangan</button>
  </div>
  <section class="card" id="econPanel">
    <h3 id="econTitle">Pertumbuhan PDB riil 2015–2024</h3>
    <p id="econDesc">Tumbuh 5,03% pada 2024; kontraksi terdalam −2,07% terjadi pada 2020 saat pandemi.</p>
    <div class="chart-wrap"><canvas class="chart" id="econChart"></canvas></div>
    <p class="src" id="econSrc">Sumber: BPS, PDB Indonesia 2015–2024.</p>
  </section>

  <div class="grid2">
    <section class="card">
      <h3>Kemiskinan &amp; pengangguran</h3>
      <ul class="fact-list">
        <li><span class="dot">▸</span><span><strong>Kemiskinan 9,03%</strong> (Maret 2024) — 25,22 juta orang; turun dari 9,36% setahun sebelumnya.</span></li>
        <li><span class="dot">▸</span><span><strong>Garis kemiskinan:</strong> Rp582.932 per kapita per bulan.</span></li>
        <li><span class="dot">▸</span><span><strong>Pengangguran 4,91%</strong> (Agustus 2024) — 7,47 juta orang; angkatan kerja 152,1 juta.</span></li>
        <li><span class="dot">▸</span><span><strong>Inflasi 1,57%</strong> (Desember 2024, y-on-y) — terendah dalam tiga tahun terakhir.</span></li>
      </ul>
      ${srcLine("BPS, Profil Kemiskinan Maret 2024; Sakernas Agustus 2024; IHK Desember 2024.")}
    </section>
    <section class="card">
      <h3>Perdagangan luar negeri 2024</h3>
      <div class="table-scroll"><table class="data">
        <thead><tr><th>Uraian</th><th class="num">Miliar US$</th></tr></thead>
        <tbody>${TRADE.map((t) => `<tr><td>${esc(t.label)}</td><td class="num">${fmt(t.value)}</td></tr>`).join("")}</tbody>
      </table></div>
      <p>Ekspor terbesar: batu bara, minyak sawit (CPO), serta besi dan baja. Mitra dagang utama: Tiongkok, Amerika Serikat, dan Jepang.</p>
      ${srcLine("BPS, Statistik Perdagangan Luar Negeri 2024.")}
    </section>
  </div>`;

  const canvas = document.getElementById("econChart");
  const title = document.getElementById("econTitle");
  const desc = document.getElementById("econDesc");
  const src = document.getElementById("econSrc");
  const tabs = {
    tabGrowth: document.getElementById("tabGrowth"),
    tabSector: document.getElementById("tabSector"),
    tabTrade: document.getElementById("tabTrade"),
  };
  const select = (key) => {
    Object.entries(tabs).forEach(([k, b]) => b.setAttribute("aria-selected", String(k === key)));
    if (key === "tabGrowth") {
      title.textContent = "Pertumbuhan PDB riil 2015–2024";
      desc.textContent = "Tumbuh 5,03% pada 2024; kontraksi terdalam −2,07% terjadi pada 2020 saat pandemi.";
      src.textContent = "Sumber: BPS, PDB Indonesia 2015–2024.";
      drawBarChart(canvas, GDP_GROWTH.map((p) => ({ label: p.year, value: p.value })), { color: "#0e7c6b", unit: "%" });
    } else if (key === "tabSector") {
      title.textContent = "PDB menurut lapangan usaha 2024";
      desc.textContent = "Industri pengolahan tetap penyumbang terbesar, diikuti perdagangan dan pertanian.";
      src.textContent = "Sumber: BPS, PDB menurut lapangan usaha 2024 (persen terhadap PDB).";
      drawHBarChart(canvas, GDP_SECTORS.map((s) => ({ label: s.label, value: s.value, color: s.label === "Industri pengolahan" ? "#e8a317" : "#0e7c6b" })), { rowHeight: 36 });
    } else {
      title.textContent = "Perdagangan luar negeri 2024";
      desc.textContent = "Surplus US$31,0 miliar: ekspor US$264,7 miliar dikurangi impor US$233,7 miliar.";
      src.textContent = "Sumber: BPS, Statistik Perdagangan Luar Negeri 2024.";
      drawBarChart(canvas, TRADE.map((t) => ({ label: t.label, value: t.value })), { color: "#0c2b3d", unit: " mld US$" });
    }
  };
  tabs.tabGrowth.addEventListener("click", () => select("tabGrowth"));
  tabs.tabSector.addEventListener("click", () => select("tabSector"));
  tabs.tabTrade.addEventListener("click", () => select("tabTrade"));
  select("tabGrowth");
}

// ---------- Provinces ----------
let provSort = { key: "pop", dir: -1 };
let provFilter = "";

function provinceRows() {
  let list = PROVINCES.filter((p) => {
    if (!provFilter) return true;
    const q = provFilter.toLowerCase();
    return p.name.toLowerCase().includes(q) || p.islands.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q);
  });
  const key = provSort.key;
  list = list.slice().sort((a, b) => (a[key] < b[key] ? -1 : a[key] > b[key] ? 1 : 0) * provSort.dir);
  const maxPop = Math.max(...PROVINCES.map((p) => p.pop));
  return list
    .map(
      (p) => `<tr>
        <td><strong>${esc(p.name)}</strong><br><span style="color:var(--muted);font-size:12.5px">Ibu kota: ${esc(p.capital)} · ${esc(p.islands)}</span></td>
        <td class="num">${fmt(p.pop)}</td>
        <td class="num">${fmt(p.area)}</td>
        <td class="num">${fmt(p.density, 0)}</td>
        <td><div class="bar-cell"><span class="bar" style="width:${Math.round((p.pop / maxPop) * 120)}px"></span>${fmt((p.pop / 281.6) * 100)}%</div></td>
      </tr>`
    )
    .join("");
}

function viewProvinsi() {
  app.innerHTML = `
  <p class="breadcrumb"><a href="#/">Beranda</a> / Provinsi</p>
  <div class="page-head"><h1>Provinsi di Indonesia</h1>
  <p>38 provinsi, 15 di antaranya ditampilkan di sini — urutkan, saring, dan bandingkan dua provinsi mana pun.</p></div>

  <section class="card">
    <h3>Provinsi berpenduduk terbanyak 2024</h3>
    <div class="chart-wrap"><canvas class="chart" id="provChart"></canvas></div>
    ${srcLine("BPS, Proyeksi Penduduk 2024. Sepuluh provinsi teratas.")}
  </section>

  <section class="card">
    <h3>Tabel provinsi</h3>
    <p>Klik judul kolom untuk mengurutkan. Ketik di kotak saring untuk mencari provinsi, pulau, atau ibu kota.</p>
    <div class="table-tools">
      <label for="provSearch">Saring:</label>
      <input id="provSearch" type="search" placeholder="cth: Jawa, Sumatera, Medan" value="${esc(provFilter)}">
      <span class="result-count" id="provCount"></span>
    </div>
    <div class="table-scroll"><table class="data">
      <thead><tr>
        <th><button data-sort="name">Provinsi</button></th>
        <th class="num"><button data-sort="pop">Penduduk (juta)</button></th>
        <th class="num"><button data-sort="area">Luas (ribu km²)</button></th>
        <th class="num"><button data-sort="density">Kepadatan (jiwa/km²)</button></th>
        <th>Pangsa penduduk</th>
      </tr></thead>
      <tbody id="provBody"></tbody>
    </table></div>
    ${srcLine("BPS, Proyeksi Penduduk 2024; luas wilayah dari data resmi pemerintah.")}
  </section>

  <section class="card">
    <h3>Bandingkan dua provinsi</h3>
    <div class="compare-box">
      <div><label for="cmpA"><strong>Provinsi A</strong></label>
        <select id="cmpA">${PROVINCES.map((p) => `<option>${esc(p.name)}</option>`).join("")}</select></div>
      <div><label for="cmpB"><strong>Provinsi B</strong></label>
        <select id="cmpB">${PROVINCES.map((p, i) => `<option ${i === 5 ? "selected" : ""}>${esc(p.name)}</option>`).join("")}</select></div>
    </div>
    <div id="cmpResult" style="margin-top:14px"></div>
  </section>`;

  drawHBarChart(document.getElementById("provChart"), PROVINCES.slice(0, 10).map((p) => ({ label: p.name, value: p.pop })), { rowHeight: 34 });

  const body = document.getElementById("provBody");
  const count = document.getElementById("provCount");
  const renderRows = () => {
    body.innerHTML = provinceRows() || `<tr><td colspan="5" class="empty">Tidak ada provinsi yang cocok dengan “${esc(provFilter)}”.</td></tr>`;
    const n = body.querySelectorAll("tr").length;
    count.textContent = body.querySelector(".empty") ? "0 provinsi" : `${n} dari ${PROVINCES.length} provinsi`;
  };
  document.querySelectorAll("[data-sort]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.sort;
      if (provSort.key === key) provSort.dir *= -1;
      else provSort = { key, dir: key === "name" ? 1 : -1 };
      renderRows();
    });
  });
  document.getElementById("provSearch").addEventListener("input", (e) => {
    provFilter = e.target.value.trim();
    renderRows();
  });
  renderRows();

  const cmpA = document.getElementById("cmpA");
  const cmpB = document.getElementById("cmpB");
  const result = document.getElementById("cmpResult");
  const renderCmp = () => {
    const a = PROVINCES.find((p) => p.name === cmpA.value);
    const b = PROVINCES.find((p) => p.name === cmpB.value);
    const row = (label, va, vb, unit) => `<tr><td>${label}</td><td class="num">${va}</td><td class="num">${vb}</td><td class="num">${unit}</td></tr>`;
    result.innerHTML = `<div class="table-scroll"><table class="data">
      <thead><tr><th>Indikator</th><th class="num">${esc(a.name)}</th><th class="num">${esc(b.name)}</th><th class="num">Satuan</th></tr></thead>
      <tbody>
        ${row("Penduduk", fmt(a.pop), fmt(b.pop), "juta jiwa")}
        ${row("Luas wilayah", fmt(a.area), fmt(b.area), "ribu km²")}
        ${row("Kepadatan", fmt(a.density, 0), fmt(b.density, 0), "jiwa/km²")}
        ${row("Pangsa penduduk nasional", fmt((a.pop / 281.6) * 100) + "%", fmt((b.pop / 281.6) * 100) + "%", "persen")}
        ${row("Ibu kota", esc(a.capital), esc(b.capital), "—")}
      </tbody></table></div>
      <p style="margin-top:10px">${a.name === b.name ? "Anda membandingkan provinsi yang sama." : a.pop > b.pop ? `<strong>${esc(a.name)}</strong> berpenduduk ${fmt(a.pop - b.pop)} juta jiwa lebih banyak daripada <strong>${esc(b.name)}</strong>.` : `<strong>${esc(b.name)}</strong> berpenduduk ${fmt(b.pop - a.pop)} juta jiwa lebih banyak daripada <strong>${esc(a.name)}</strong>.`}</p>`;
  };
  cmpA.addEventListener("change", renderCmp);
  cmpB.addEventListener("change", renderCmp);
  renderCmp();
}

// ---------- Education & health ----------
function viewPendidikan() {
  const table = (rows) =>
    `<div class="table-scroll"><table class="data"><thead><tr><th>Indikator</th><th class="num">Nilai</th><th>Catatan</th></tr></thead>
    <tbody>${rows.map((r) => `<tr><td>${esc(r.indicator)}</td><td class="num"><strong>${esc(r.value)}</strong></td><td>${esc(r.note)}</td></tr>`).join("")}</tbody></table></div>`;
  app.innerHTML = `
  <p class="breadcrumb"><a href="#/">Beranda</a> / Pendidikan &amp; Kesehatan</p>
  <div class="page-head"><h1>Pendidikan &amp; Kesehatan</h1>
  <p>Seberapa jauh Indonesia bersekolah dan seberapa sehat penduduknya — indikator 2024.</p></div>
  ${kpiCards(KEY_INDICATORS.filter((k) => ["Harapan hidup", "Indeks Pembangunan Manusia"].includes(k.label)))}
  <div class="grid2">
    <section class="card"><h3>Pendidikan</h3>${table(EDUCATION)}${srcLine("BPS, IPM 2024; Kemendikbudristek, Data Pokok Pendidikan 2024.")}</section>
    <section class="card"><h3>Kesehatan</h3>${table(HEALTH)}${srcLine("BPS, IPM 2024; Kemenkes; BPJS Kesehatan 2024; SSGI 2023.")}</section>
  </div>
  <section class="card">
    <h3>Membaca angka-angka ini</h3>
    <ul class="fact-list">
      <li><span class="dot">▸</span><span><strong>IPM 75,02</strong> menempatkan Indonesia pada kategori pembangunan manusia “tinggi” menurut standar UNDP (70–80).</span></li>
      <li><span class="dot">▸</span><span><strong>Stunting 21,5%</strong> masih di atas target nasional 14% pada 2024 — isu gizi balita tetap prioritas.</span></li>
      <li><span class="dot">▸</span><span><strong>Partisipasi SMA 66,8%</strong> menunjukkan sepertiga remaja usia SMA belum bersekolah di jenjang itu.</span></li>
    </ul>
  </section>`;
}

// ---------- Sources ----------
function viewTentang() {
  app.innerHTML = `
  <p class="breadcrumb"><a href="#/">Beranda</a> / Sumber Data</p>
  <div class="page-head"><h1>Sumber Data &amp; Metodologi</h1>
  <p>Setiap angka di NusaData berasal dari publikasi resmi. Halaman ini mencatat rujukan lengkapnya.</p></div>
  <section class="card">
    <h3>Rujukan</h3>
    <div class="table-scroll"><table class="data">
      <thead><tr><th>Publikasi</th><th>Isi yang dipakai</th><th class="num">Tahun</th></tr></thead>
      <tbody>${SOURCES.map((s) => `<tr><td><strong>${esc(s.name)}</strong></td><td>${esc(s.detail)}</td><td class="num">${esc(s.year)}</td></tr>`).join("")}</tbody>
    </table></div>
  </section>
  <section class="card">
    <h3>Metodologi</h3>
    <ul class="fact-list">
      <li><span class="dot">▸</span><span>Angka penduduk 2020 berasal dari Sensus Penduduk; tahun lain dari proyeksi resmi BPS 2020–2045.</span></li>
      <li><span class="dot">▸</span><span>Angka dibulatkan ke satu desimal untuk keterbacaan; perhitungan (misalnya pangsa provinsi) memakai angka yang ditampilkan.</span></li>
      <li><span class="dot">▸</span><span>PDB per kapita dalam dolar AS memakai kurs rata-rata tahun berjalan.</span></li>
      <li><span class="dot">▸</span><span>Situs ini tidak mengambil data dari internet saat dibuka — semua angka tersimpan di dalam berkas situs.</span></li>
    </ul>
  </section>
  <section class="card">
    <h3>Tentang NusaData</h3>
    <p>NusaData adalah portal statistik independen buatan pembaca data untuk publik Indonesia. Nama dan desainnya orisinal dan tidak berafiliasi dengan Badan Pusat Statistik atau instansi pemerintah mana pun. Situs ini dibuat untuk lomba “Make the best national statistics site” di make.fun, November 2026.</p>
    <p><a class="btn small" href="#/">Kembali ke Beranda →</a></p>
  </section>`;
}

// ---------- Search results ----------
function viewSearch(query) {
  const q = query.trim().toLowerCase();
  const hits = q
    ? SEARCH_INDEX.filter((s) => (s.title + " " + s.text).toLowerCase().includes(q))
    : [];
  app.innerHTML = `
  <p class="breadcrumb"><a href="#/">Beranda</a> / Pencarian</p>
  <div class="page-head"><h1>Hasil pencarian: “${esc(query.trim())}”</h1>
  <p>${hits.length ? `${hits.length} hasil ditemukan.` : "Tidak ada hasil. Coba kata lain, misalnya “PDB”, “kemiskinan”, atau “Jawa Barat”."}</p></div>
  ${hits
    .map(
      (h) => `<section class="card"><h3><a href="${h.route}">${esc(h.title)}</a></h3><p>${esc(h.text)}</p></section>`
    )
    .join("")}
  <p><a class="btn small" href="#/">Kembali ke Beranda →</a></p>`;
}

// ---------- Router ----------
const ROUTES = {
  "": viewHome,
  penduduk: viewPenduduk,
  ekonomi: viewEkonomi,
  provinsi: viewProvinsi,
  pendidikan: viewPendidikan,
  tentang: viewTentang,
};

export function render() {
  const hash = window.location.hash || "#/";
  const [path, queryString] = hash.slice(2).split("?");
  const params = new URLSearchParams(queryString || "");
  document.querySelectorAll("[data-nav]").forEach((a) => {
    const key = a.dataset.nav;
    a.classList.toggle("active", (key === "home" && (path === "" || path === "/")) || key === path);
  });
  if (path === "cari") {
    viewSearch(params.get("q") || "");
  } else if (ROUTES[path] || path === "/" || path === "") {
    (ROUTES[path] || viewHome)();
  } else {
    app.innerHTML = `<div class="page-head"><h1>Halaman tidak ditemukan</h1>
      <p>Alamat “${esc(path)}” tidak ada di NusaData.</p></div>
      <p><a class="btn" href="#/">Kembali ke Beranda →</a></p>`;
  }
  window.scrollTo(0, 0);
}
