// Nusantara Data — router and app shell. Hash routes only; no network calls.
// Routes: #/ (dashboard), #/indicators, #/indicator/<id>, #/provinces,
// #/province/<slug>, #/compare?a=&b=&c=, #/about.
import {
  dashboardView, bindDashboard,
  indicatorsView, indicatorView,
  provincesView, bindProvinces,
  provinceView, compareView, bindCompare, aboutView,
} from './views.js';

const app = document.getElementById('app');
const NAV = [
  ['#/', 'Dasbor'],
  ['#/indicators', 'Indikator'],
  ['#/provinces', 'Provinsi'],
  ['#/compare', 'Bandingkan'],
  ['#/about', 'Tentang'],
];

function parseHash() {
  const raw = location.hash.replace(/^#/, '') || '/';
  const [pathPart, queryPart] = raw.split('?');
  const parts = pathPart.split('/').filter(Boolean);
  return { parts, params: new URLSearchParams(queryPart || '') };
}

function render() {
  const { parts, params } = parseHash();
  const [first, second] = parts;
  let html = '';
  let bind = null;
  if (parts.length === 0) {
    html = dashboardView();
    bind = bindDashboard;
  } else if (first === 'indicators') {
    html = indicatorsView();
  } else if (first === 'indicator' && second) {
    html = indicatorView(second);
  } else if (first === 'provinces') {
    html = provincesView();
    bind = bindProvinces;
  } else if (first === 'province' && second) {
    html = provinceView(second);
  } else if (first === 'compare') {
    html = compareView(params);
    bind = bindCompare;
  } else if (first === 'about') {
    html = aboutView();
  } else {
    html = '<section><h1>Halaman tidak ditemukan</h1><p><a href="#/">Kembali ke dasbor</a></p></section>';
  }
  app.innerHTML = html;
  document.querySelectorAll('.site-nav a').forEach((link) => {
    const href = link.getAttribute('href');
    const active = (href === '#/' && parts.length === 0) || (href !== '#/' && parts.length > 0 && '#/' + first === href);
    link.classList.toggle('active', active);
  });
  if (bind) bind();
  window.scrollTo(0, 0);
}

function buildNav() {
  const nav = document.querySelector('.site-nav');
  nav.innerHTML = NAV.map(([href, label]) => `<a href="${href}">${label}</a>`).join('');
}

buildNav();
window.addEventListener('hashchange', render);
render();
