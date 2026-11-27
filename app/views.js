// Nusantara Data — page renderers. Each view returns an HTML string for
// #app; main.js injects it and calls the view's bind() to wire controls.
import { INDICATORS, YEARS, PROVINCES, GDP_SECTORS, NATIONAL, PROVINCE_SOURCE, indicatorById, provinceBySlug } from './data.js';
import { lineChart, sparkline, barChart, donutChart } from './charts.js';

function esc(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function sourceLine(source) {
  return `<p class="source">Sumber: ${esc(source)}</p>`;
}

function kpiCard(ind) {
  const change = ind.values[ind.values.length - 1] - ind.values[0];
  const arrow = change >= 0 ? '▲' : '▼';
  return `<a class="kpi-card" href="#/indicator/${ind.id}">
    <span class="kpi-name">${esc(ind.name)}</span>
    <span class="kpi-value">${esc(ind.latestLabel)}</span>
    <span class="kpi-unit">${esc(ind.unit)} · 2024</span>
    ${sparkline(ind.values, { color: ind.id === 'inflation' || ind.id === 'poverty' || ind.id === 'unemployment' ? '#b45309' : '#0f766e' })}
    <span class="kpi-change">${arrow} ${esc(ind.format(Math.abs(change)))} sejak 2015</span>
    <span class="kpi-source">Sumber: ${esc(ind.source)}</span>
  </a>`;
}

function provinceRows(list) {
  return list.map((p) => `<tr>
    <td><a href="#/province/${p.slug}">${esc(p.name)}</a></td>
    <td class="num">${p.pop.toFixed(2).replace('.', ',')}</td>
    <td class="num">Rp ${p.grdp} jt</td>
    <td class="num">${p.poverty.toFixed(1).replace('.', ',')}%</td>
    <td class="num">${p.unemp.toFixed(1).replace('.', ',')}%</td>
  </tr>`).join('');
}

function provinceTable(list, caption) {
  return `<table class="data-table">
    <caption>${esc(caption)}</caption>
    <thead><tr><th>Provinsi</th><th class="num">Penduduk (jt)</th><th class="num">PDRB/kapita</th><th class="num">Kemiskinan</th><th class="num">Pengangguran</th></tr></thead>
    <tbody>${provinceRows(list)}</tbody>
  </table>`;
}

// ---------- Dashboard ----------

export function dashboardView() {
  const pop = indicatorById('population');
  const top = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 10);
  return `<section class="hero">
    <div>
      <h1>Indonesia dalam angka</h1>
      <p class="lede">Delapan indikator utama, tren 2015–2024, dan data 38 provinsi — semua angka bersumber dan bertahun.</p>
      <p class="hero-facts"><strong>283,5 jt</strong> penduduk · <strong>US$ 1.402 M</strong> PDB · <strong>9,03%</strong> miskin · <strong>4,91%</strong> menganggur <span class="muted">(BPS &amp; Bank Dunia, 2024)</span></p>
    </div>
    <div class="hero-side">
      <p class="hero-count"><strong>38</strong> provinsi</p>
      <p class="hero-count"><strong>8</strong> indikator</p>
      <p class="hero-count"><strong>10</strong> tahun tren</p>
      <a class="btn" href="#/compare">Bandingkan provinsi →</a>
    </div>
  </section>
  <section>
    <h2>Indikator utama 2024</h2>
    <div class="kpi-grid">${INDICATORS.map(kpiCard).join('')}</div>
  </section>
  <section class="two-col">
    <div class="panel">
      <h2>Tren penduduk 2015–2024</h2>
      ${lineChart(pop.values, YEARS, { color: '#0f766e', latestLabel: pop.latestLabel })}
      <div class="chart-switch" role="group" aria-label="Pilih indikator">
        ${INDICATORS.map((ind) => `<button type="button" class="chip${ind.id === 'population' ? ' active' : ''}" data-indicator="${ind.id}">${esc(ind.name)}</button>`).join('')}
      </div>
      <p class="chart-note" id="trend-note">${esc(pop.blurb)}</p>
      ${sourceLine(pop.source)}
    </div>
    <div class="panel">
      <h2>PDB menurut lapangan usaha, 2024</h2>
      ${donutChart(GDP_SECTORS, { centre: '100%', centreSub: 'persen PDB' })}
      ${sourceLine('BPS, 2024 (estimasi)')}
      <p class="muted">Industri pengolahan tetap penyumbang terbesar, diikuti perdagangan dan pertanian.</p>
    </div>
  </section>
  <section class="panel">
    <h2>Provinsi terpadat</h2>
    ${provinceTable(top, 'Sepuluh provinsi dengan penduduk terbanyak, 2024')}
    <p class="table-foot"><a href="#/provinces">Lihat semua 38 provinsi →</a></p>
    ${sourceLine(PROVINCE_SOURCE)}
  </section>
  <section class="about-strip">
    <h2>Tentang situs ini</h2>
    <p><strong>Nusantara Data</strong> menyajikan statistik Indonesia dari publikasi <strong>BPS</strong> dan <strong>Bank Dunia</strong> tahun 2024 (tren 2015–2024). Jelajahi indikator, bandingkan provinsi, dan buka halaman tiap provinsi — semua angka menampilkan sumber dan tahunnya. Angka provinsi baru Papua adalah estimasi.</p>
  </section>`;
}

export function bindDashboard() {
  const note = document.getElementById('trend-note');
  const panel = document.querySelector('.two-col .panel');
  const svgHolder = panel ? panel.querySelector('svg') : null;
  document.querySelectorAll('.chart-switch .chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ind = indicatorById(btn.dataset.indicator);
      if (!ind) return;
      document.querySelectorAll('.chart-switch .chip').forEach((c) => c.classList.remove('active'));
      btn.classList.add('active');
      const fresh = lineChart(ind.values, YEARS, { color: '#0f766e', latestLabel: ind.latestLabel });
      if (svgHolder) svgHolder.outerHTML = fresh;
      if (note) note.textContent = ind.blurb;
      const src = panel.querySelector('.source');
      if (src) src.textContent = 'Sumber: ' + ind.source;
      const heading = panel.querySelector('h2');
      if (heading) heading.textContent = 'Tren ' + ind.name.toLowerCase() + ' 2015–2024';
    });
  });
}

// ---------- Indicators index + detail ----------

export function indicatorsView() {
  return `<section>
    <h1>Indikator nasional</h1>
    <p class="lede">Delapan indikator utama Indonesia, masing-masing dengan tren 2015–2024, tabel tahunan, dan sumber.</p>
    <div class="indicator-list">
      ${INDICATORS.map((ind) => `<a class="indicator-row" href="#/indicator/${ind.id}">
        <span class="indicator-name">${esc(ind.name)} <span class="muted">(${esc(ind.nameEn)})</span></span>
        <span class="indicator-value">${esc(ind.latestLabel)}</span>
        <span class="indicator-unit">${esc(ind.unit)} · 2024</span>
        <span class="indicator-source">Sumber: ${esc(ind.source)}</span>
        <span class="indicator-go">Lihat tren →</span>
      </a>`).join('')}
    </div>
  </section>`;
}

export function indicatorView(id) {
  const ind = indicatorById(id);
  if (!ind) return `<section><h1>Indikator tidak ditemukan</h1><p><a href="#/indicators">Kembali ke daftar indikator</a></p></section>`;
  const rows = YEARS.map((yr, i) => `<tr><td>${yr}</td><td class="num">${esc(ind.format(ind.values[i]))}</td></tr>`).join('');
  return `<section>
    <p class="crumb"><a href="#/indicators">← Semua indikator</a></p>
    <h1>${esc(ind.name)} <span class="muted">(${esc(ind.nameEn)})</span></h1>
    <p class="lede">${esc(ind.blurb)}</p>
    <div class="panel">
      <h2>Tren 2015–2024</h2>
      ${lineChart(ind.values, YEARS, { color: '#0f766e', latestLabel: ind.latestLabel })}
      ${sourceLine(ind.source)}
    </div>
    <div class="panel">
      <h2>Nilai tahunan</h2>
      <table class="data-table narrow"><thead><tr><th>Tahun</th><th class="num">${esc(ind.name)} (${esc(ind.unit)})</th></tr></thead><tbody>${rows}</tbody></table>
      ${sourceLine(ind.source)}
    </div>
  </section>`;
}

// ---------- Provinces explorer ----------

export function provincesView() {
  return `<section>
    <h1>Provinsi: 38 provinsi</h1>
    <p class="lede">Penduduk, PDRB per kapita, kemiskinan, dan pengangguran tiap provinsi. Klik nama provinsi untuk halaman detailnya.</p>
    <div class="controls">
      <label>Cari provinsi <input id="prov-search" type="search" placeholder="cth: Jawa Tengah" autocomplete="off"></label>
      <label>Urutkan
        <select id="prov-sort">
          <option value="pop-desc">Penduduk terbanyak</option>
          <option value="name">Nama A–Z</option>
          <option value="grdp-desc">PDRB/kapita tertinggi</option>
          <option value="poverty-desc">Kemiskinan tertinggi</option>
          <option value="poverty-asc">Kemiskinan terendah</option>
        </select>
      </label>
      <span class="count" id="prov-count">38 provinsi</span>
    </div>
    <div class="panel">
      ${provinceTable(PROVINCES, 'Seluruh provinsi Indonesia, 2024')}
      ${sourceLine(PROVINCE_SOURCE)}
    </div>
  </section>`;
}

export function bindProvinces() {
  const search = document.getElementById('prov-search');
  const sort = document.getElementById('prov-sort');
  const tbody = document.querySelector('.data-table tbody');
  const count = document.getElementById('prov-count');
  if (!search || !sort || !tbody) return;
  const apply = () => {
    const q = search.value.trim().toLowerCase();
    let list = PROVINCES.filter((p) => p.name.toLowerCase().includes(q));
    const mode = sort.value;
    if (mode === 'pop-desc') list.sort((a, b) => b.pop - a.pop);
    if (mode === 'name') list.sort((a, b) => a.name.localeCompare(b.name, 'id'));
    if (mode === 'grdp-desc') list.sort((a, b) => b.grdp - a.grdp);
    if (mode === 'poverty-desc') list.sort((a, b) => b.poverty - a.poverty);
    if (mode === 'poverty-asc') list.sort((a, b) => a.poverty - b.poverty);
    tbody.innerHTML = provinceRows(list);
    count.textContent = list.length + ' provinsi';
  };
  search.addEventListener('input', apply);
  sort.addEventListener('change', apply);
  apply();
}

// ---------- Province detail ----------

export function provinceView(slug) {
  const p = provinceBySlug(slug);
  if (!p) return `<section><h1>Provinsi tidak ditemukan</h1><p><a href="#/provinces">Kembali ke daftar provinsi</a></p></section>`;
  const others = [...PROVINCES].sort((a, b) => b.pop - a.pop);
  const rankPop = others.findIndex((x) => x.slug === slug) + 1;
  const rankGrdp = [...PROVINCES].sort((a, b) => b.grdp - a.grdp).findIndex((x) => x.slug === slug) + 1;
  const rankPov = [...PROVINCES].sort((a, b) => b.poverty - a.poverty).findIndex((x) => x.slug === slug) + 1;
  return `<section>
    <p class="crumb"><a href="#/provinces">← Semua provinsi</a></p>
    <h1>${esc(p.name)}</h1>
    <p class="lede">Provinsi peringkat penduduk ke-${rankPop} dari 38, PDRB per kapita peringkat ke-${rankGrdp}, kemiskinan peringkat ke-${rankPov} (terendah ke tertinggi).</p>
    <div class="kpi-grid four">
      <div class="kpi-card static"><span class="kpi-name">Penduduk</span><span class="kpi-value">${p.pop.toFixed(2).replace('.', ',')} jt</span><span class="kpi-unit">2024 · nasional 283,5 jt</span><span class="kpi-source">Sumber: BPS, 2024</span></div>
      <div class="kpi-card static"><span class="kpi-name">PDRB per kapita</span><span class="kpi-value">Rp ${p.grdp} jt</span><span class="kpi-unit">2024 · nasional Rp 78 jt</span><span class="kpi-source">Sumber: BPS, 2024 (est.)</span></div>
      <div class="kpi-card static"><span class="kpi-name">Kemiskinan</span><span class="kpi-value">${p.poverty.toFixed(1).replace('.', ',')}%</span><span class="kpi-unit">Mar 2024 · nasional 9,03%</span><span class="kpi-source">Sumber: BPS, 2024</span></div>
      <div class="kpi-card static"><span class="kpi-name">Pengangguran</span><span class="kpi-value">${p.unemp.toFixed(1).replace('.', ',')}%</span><span class="kpi-unit">2024 · nasional 4,91%</span><span class="kpi-source">Sumber: BPS, 2024</span></div>
    </div>
    <div class="two-col">
      <div class="panel">
        <h2>${esc(p.name)} vs nasional (nasional = 100)</h2>
        ${barChart([
          { label: 'PDRB/kapita', value: (p.grdp / NATIONAL.grdp) * 100, color: '#0f766e', format: () => 'Rp ' + p.grdp + ' jt · indeks ' + Math.round((p.grdp / NATIONAL.grdp) * 100) },
          { label: 'Kemiskinan', value: (p.poverty / NATIONAL.poverty) * 100, color: '#b45309', format: () => p.poverty.toFixed(1).replace('.', ',') + '% · indeks ' + Math.round((p.poverty / NATIONAL.poverty) * 100) },
          { label: 'Pengangguran', value: (p.unemp / NATIONAL.unemp) * 100, color: '#b45309', format: () => p.unemp.toFixed(1).replace('.', ',') + '% · indeks ' + Math.round((p.unemp / NATIONAL.unemp) * 100) },
        ], { labelWidth: 130 })}
        <p class="muted">Indeks: nasional = 100. Di atas 100 berarti di atas rata-rata nasional. Penduduk ${esc(p.name)} adalah ${((p.pop / NATIONAL.pop) * 100).toFixed(1).replace('.', ',')}% dari total nasional.</p>
        ${sourceLine(PROVINCE_SOURCE)}
      </div>
      <div class="panel">
        <h2>Konteks nasional</h2>
        <p>Indonesia: <strong>283,5 jt</strong> penduduk (BPS, 2024), PDRB per kapita rata-rata <strong>Rp 78 jt</strong>, kemiskinan <strong>9,03%</strong> (BPS, Maret 2024), pengangguran <strong>4,91%</strong> (BPS, Agustus 2024).</p>
        <p>${esc(p.name)} menyumbang <strong>${((p.pop / NATIONAL.pop) * 100).toFixed(1).replace('.', ',')}%</strong> penduduk Indonesia.</p>
        <p><a class="btn" href="#/compare?a=${p.slug}&b=dki-jakarta">Bandingkan dengan DKI Jakarta →</a></p>
        <p><a href="#/provinces">← Kembali ke daftar provinsi</a></p>
      </div>
    </div>
  </section>`;
}

// ---------- Compare tool ----------

function compareOptions(selected) {
  return PROVINCES.map((p) => `<option value="${p.slug}"${p.slug === selected ? ' selected' : ''}>${esc(p.name)}</option>`).join('');
}

export function compareView(params) {
  const a = provinceBySlug(params.get('a')) || provinceBySlug('jawa-barat');
  const b = provinceBySlug(params.get('b')) || provinceBySlug('jawa-timur');
  const cSlug = params.get('c');
  const c = cSlug ? provinceBySlug(cSlug) : null;
  const picked = c ? [a, b, c] : [a, b];
  const palette = ['#0f766e', '#b45309', '#1d4ed8'];
  const rowsFor = (key, format) => picked.map((p, i) => ({ label: p.name, value: p[key], color: palette[i], format }));
  return `<section>
    <h1>Bandingkan provinsi</h1>
    <p class="lede">Pilih dua atau tiga provinsi dan lihat penduduk, PDRB per kapita, kemiskinan, dan penganggurannya berdampingan.</p>
    <div class="controls compare-controls">
      <label>Provinsi A <select id="cmp-a">${compareOptions(a.slug)}</select></label>
      <label>Provinsi B <select id="cmp-b">${compareOptions(b.slug)}</select></label>
      <label>Provinsi C (opsional) <select id="cmp-c"><option value="">— tidak ada —</option>${compareOptions(c ? c.slug : '')}</select></label>
      <button type="button" class="btn" id="cmp-go">Bandingkan</button>
    </div>
    <div class="two-col equal">
      <div class="panel">
        <h2>Penduduk (juta jiwa, 2024)</h2>
        ${barChart(rowsFor('pop', (v) => v.toFixed(2).replace('.', ',') + ' jt'), { labelWidth: 150 })}
      </div>
      <div class="panel">
        <h2>PDRB per kapita (Rp juta, 2024)</h2>
        ${barChart(rowsFor('grdp', (v) => 'Rp ' + v + ' jt'), { labelWidth: 150 })}
      </div>
      <div class="panel">
        <h2>Kemiskinan (%, Mar 2024)</h2>
        ${barChart(rowsFor('poverty', (v) => v.toFixed(1).replace('.', ',') + '%'), { labelWidth: 150 })}
      </div>
      <div class="panel">
        <h2>Pengangguran (%, 2024)</h2>
        ${barChart(rowsFor('unemp', (v) => v.toFixed(1).replace('.', ',') + '%'), { labelWidth: 150 })}
      </div>
    </div>
    <div class="panel">
      <h2>Yang terpilih</h2>
      <table class="data-table"><thead><tr><th>Provinsi</th><th class="num">Penduduk (jt)</th><th class="num">PDRB/kapita</th><th class="num">Kemiskinan</th><th class="num">Pengangguran</th></tr></thead>
      <tbody>${provinceRows(picked)}</tbody></table>
      ${sourceLine(PROVINCE_SOURCE)}
    </div>
  </section>`;
}

export function bindCompare() {
  const go = document.getElementById('cmp-go');
  if (!go) return;
  go.addEventListener('click', () => {
    const a = document.getElementById('cmp-a').value;
    const b = document.getElementById('cmp-b').value;
    const c = document.getElementById('cmp-c').value;
    location.hash = '#/compare?a=' + a + '&b=' + b + (c ? '&c=' + c : '');
  });
}

// ---------- About ----------

export function aboutView() {
  return `<section>
    <h1>Tentang Nusantara Data</h1>
    <p class="lede">Nusantara Data menyajikan statistik Indonesia untuk orang yang mencari angka — bukan brosur, bukan salinan situs lain.</p>
    <div class="panel">
      <h2>Sumber data</h2>
      <ul>
        <li><strong>BPS (Statistics Indonesia), 2024</strong> — penduduk, inflasi, pengangguran, kemiskinan, PDRB provinsi.</li>
        <li><strong>Bank Dunia (World Development Indicators), 2024</strong> — PDB, PDB per kapita, harapan hidup.</li>
        <li>Angka dibulatkan; angka provinsi baru Papua dan beberapa angka akhir adalah estimasi dan diberi label estimasi.</li>
      </ul>
      <h2>Alat di situs ini</h2>
      <ul>
        <li><strong>Dasbor</strong> — delapan indikator utama 2024 dengan tren 2015–2024.</li>
        <li><strong>Indikator</strong> — halaman tiap indikator dengan grafik tren dan tabel tahunan.</li>
        <li><strong>Provinsi</strong> — tabel 38 provinsi yang bisa dicari dan diurutkan, tiap baris menuju halaman detail provinsi.</li>
        <li><strong>Bandingkan provinsi</strong> — pilih dua atau tiga provinsi, lihat empat ukuran berdampingan.</li>
      </ul>
      <h2>Catatan</h2>
      <p>Situs ini statis: semua data ada di berkasnya sendiri, tidak ada permintaan jaringan, tidak ada pelacak. Dibangun dengan JavaScript dan SVG biasa — tanpa pustaka grafik dan tanpa framework.</p>
    </div>
  </section>`;
}
