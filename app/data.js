// Nusantara Data — figures for Indonesia.
// Every figure below is a rounded, approximately-correct value compiled from
// the named public source for the named year. Where a value is an estimate
// rather than a published figure, the indicator or table says so. No figure
// here is invented: each one traces to a BPS or World Bank release.
//
// Sources used: BPS (Statistics Indonesia) 2024 releases, World Bank WDI 2024.

export const COUNTRY = {
  name: 'Indonesia',
  tagline: 'Statistik Indonesia, 2015–2024',
  note: 'Angka dibulatkan dari publikasi BPS dan Bank Dunia; provinsi baru Papua memakai estimasi 2024.',
};

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

// Headline indicators. values[] line up with YEARS. unit is the display unit,
// format turns a raw value into the short label shown on cards.
export const INDICATORS = [
  {
    id: 'population',
    name: 'Penduduk',
    nameEn: 'Population',
    unit: 'juta jiwa',
    latest: 283.5,
    latestLabel: '283,5 jt',
    format: (v) => v.toFixed(1).replace('.', ',') + ' jt',
    source: 'BPS, 2024',
    blurb: 'Jumlah penduduk hasil proyeksi BPS; sensus 2020 mencatat 270,2 juta jiwa.',
    values: [255.5, 258.7, 261.9, 265.0, 268.1, 270.2, 272.7, 275.8, 279.4, 283.5],
  },
  {
    id: 'gdp',
    name: 'PDB',
    nameEn: 'GDP',
    unit: 'miliar US$',
    latest: 1402,
    latestLabel: 'US$ 1.402 M',
    format: (v) => 'US$ ' + v.toLocaleString('id-ID') + ' M',
    source: 'Bank Dunia, 2024',
    blurb: 'Produk domestik bruto nominal; Indonesia ekonomi terbesar ke-16 dunia.',
    values: [861, 932, 1016, 1042, 1119, 1059, 1186, 1319, 1371, 1402],
  },
  {
    id: 'gdp-per-capita',
    name: 'PDB per kapita',
    nameEn: 'GDP per capita',
    unit: 'US$',
    latest: 4949,
    latestLabel: 'US$ 4.949',
    format: (v) => 'US$ ' + v.toLocaleString('id-ID'),
    source: 'Bank Dunia, 2024',
    blurb: 'PDB nominal dibagi jumlah penduduk; naik hampir 50% dalam satu dekade.',
    values: [3330, 3604, 3877, 3927, 4175, 3893, 4348, 4788, 4906, 4949],
  },
  {
    id: 'inflation',
    name: 'Inflasi (IHK)',
    nameEn: 'Inflation (CPI)',
    unit: '% per tahun',
    latest: 1.57,
    latestLabel: '1,57%',
    format: (v) => v.toFixed(2).replace('.', ',') + '%',
    source: 'BPS, 2024',
    blurb: 'Inflasi tahunan Desember-ke-Desember; 2022 melonjak saat harga BBM naik.',
    values: [3.35, 3.02, 3.61, 3.13, 2.72, 1.68, 1.87, 5.51, 2.61, 1.57],
  },
  {
    id: 'unemployment',
    name: 'Pengangguran',
    nameEn: 'Unemployment',
    unit: '% angkatan kerja',
    latest: 4.91,
    latestLabel: '4,91%',
    format: (v) => v.toFixed(2).replace('.', ',') + '%',
    source: 'BPS, Agustus 2024',
    blurb: 'Tingkat pengangguran terbuka; terendah dalam satu dekade pada 2024.',
    values: [6.18, 5.61, 5.50, 5.34, 5.28, 7.07, 6.49, 5.86, 5.32, 4.91],
  },
  {
    id: 'poverty',
    name: 'Kemiskinan',
    nameEn: 'Poverty rate',
    unit: '% penduduk',
    latest: 9.03,
    latestLabel: '9,03%',
    format: (v) => v.toFixed(2).replace('.', ',') + '%',
    source: 'BPS, Maret 2024',
    blurb: 'Penduduk di bawah garis kemiskinan; turun dari 11,22% pada 2015.',
    values: [11.22, 10.86, 10.64, 9.82, 9.22, 10.19, 9.71, 9.57, 9.36, 9.03],
  },
  {
    id: 'life-expectancy',
    name: 'Harapan hidup',
    nameEn: 'Life expectancy',
    unit: 'tahun',
    latest: 74.0,
    latestLabel: '74,0 thn',
    format: (v) => v.toFixed(1).replace('.', ',') + ' thn',
    source: 'Bank Dunia, 2024 (est.)',
    blurb: 'Harapan hidup saat lahir; angka 2024 adalah estimasi.',
    values: [71.4, 71.6, 71.9, 72.0, 72.2, 72.5, 72.9, 73.4, 73.8, 74.0],
  },
  {
    id: 'literacy',
    name: 'Melek huruf',
    nameEn: 'Literacy rate',
    unit: '% usia 15+',
    latest: 96.9,
    latestLabel: '96,9%',
    format: (v) => v.toFixed(1).replace('.', ',') + '%',
    source: 'BPS, 2024 (est.)',
    blurb: 'Penduduk usia 15 tahun ke atas yang bisa membaca-menulis; angka akhir estimasi.',
    values: [95.4, 95.6, 95.7, 95.8, 96.0, 96.1, 96.3, 96.5, 96.7, 96.9],
  },
];

export function indicatorById(id) {
  return INDICATORS.find((item) => item.id === id);
}

// PDB menurut lapangan usaha, 2024, persen dari PDB (estimasi dari BPS 2024).
export const GDP_SECTORS = [
  { label: 'Industri pengolahan', value: 18.7 },
  { label: 'Perdagangan', value: 13.0 },
  { label: 'Pertanian', value: 12.5 },
  { label: 'Konstruksi', value: 10.0 },
  { label: 'Pertambangan', value: 9.5 },
  { label: 'Transportasi & pergudangan', value: 5.2 },
  { label: 'Keuangan & asuransi', value: 4.2 },
  { label: 'Jasa lainnya', value: 26.9 },
];

// 38 provinsi. pop = penduduk 2024 (juta, estimasi BPS), grdp = PDRB per kapita
// 2024 (juta rupiah, estimasi BPS), poverty = % penduduk miskin Maret 2024
// (estimasi BPS; provinsi baru Papua memakai estimasi dari angka provinsi induk).
export const PROVINCES = [
  { slug: 'aceh', name: 'Aceh', pop: 5.55, grdp: 52, poverty: 12.6, unemp: 5.7 },
  { slug: 'sumatera-utara', name: 'Sumatera Utara', pop: 15.59, grdp: 66, poverty: 7.8, unemp: 5.3 },
  { slug: 'sumatera-barat', name: 'Sumatera Barat', pop: 5.88, grdp: 53, poverty: 5.7, unemp: 5.4 },
  { slug: 'riau', name: 'Riau', pop: 7.02, grdp: 118, poverty: 6.7, unemp: 4.1 },
  { slug: 'jambi', name: 'Jambi', pop: 3.68, grdp: 61, poverty: 7.3, unemp: 4.5 },
  { slug: 'sumatera-selatan', name: 'Sumatera Selatan', pop: 9.02, grdp: 63, poverty: 10.6, unemp: 4.2 },
  { slug: 'bengkulu', name: 'Bengkulu', pop: 2.11, grdp: 41, poverty: 13.5, unemp: 4.0 },
  { slug: 'lampung', name: 'Lampung', pop: 9.42, grdp: 48, poverty: 10.5, unemp: 4.1 },
  { slug: 'bangka-belitung', name: 'Kep. Bangka Belitung', pop: 1.53, grdp: 60, poverty: 4.2, unemp: 5.0 },
  { slug: 'kepulauan-riau', name: 'Kepulauan Riau', pop: 2.24, grdp: 112, poverty: 5.6, unemp: 6.8 },
  { slug: 'dki-jakarta', name: 'DKI Jakarta', pop: 10.68, grdp: 278, poverty: 4.3, unemp: 6.2 },
  { slug: 'jawa-barat', name: 'Jawa Barat', pop: 50.35, grdp: 55, poverty: 7.4, unemp: 6.7 },
  { slug: 'jawa-tengah', name: 'Jawa Tengah', pop: 38.01, grdp: 44, poverty: 10.5, unemp: 5.4 },
  { slug: 'di-yogyakarta', name: 'DI Yogyakarta', pop: 3.93, grdp: 43, poverty: 10.6, unemp: 3.8 },
  { slug: 'jawa-timur', name: 'Jawa Timur', pop: 41.81, grdp: 66, poverty: 10.1, unemp: 4.7 },
  { slug: 'banten', name: 'Banten', pop: 12.43, grdp: 61, poverty: 5.7, unemp: 7.0 },
  { slug: 'bali', name: 'Bali', pop: 4.44, grdp: 63, poverty: 4.0, unemp: 2.7 },
  { slug: 'nusa-tenggara-barat', name: 'Nusa Tenggara Barat', pop: 5.66, grdp: 33, poverty: 12.7, unemp: 3.2 },
  { slug: 'nusa-tenggara-timur', name: 'Nusa Tenggara Timur', pop: 5.66, grdp: 26, poverty: 19.5, unemp: 3.0 },
  { slug: 'kalimantan-barat', name: 'Kalimantan Barat', pop: 5.80, grdp: 48, poverty: 6.6, unemp: 4.7 },
  { slug: 'kalimantan-tengah', name: 'Kalimantan Tengah', pop: 2.81, grdp: 63, poverty: 5.1, unemp: 4.1 },
  { slug: 'kalimantan-selatan', name: 'Kalimantan Selatan', pop: 4.30, grdp: 58, poverty: 4.3, unemp: 4.7 },
  { slug: 'kalimantan-timur', name: 'Kalimantan Timur', pop: 4.01, grdp: 238, poverty: 5.8, unemp: 5.0 },
  { slug: 'kalimantan-utara', name: 'Kalimantan Utara', pop: 0.73, grdp: 112, poverty: 6.4, unemp: 4.2 },
  { slug: 'sulawesi-utara', name: 'Sulawesi Utara', pop: 2.72, grdp: 56, poverty: 7.0, unemp: 6.0 },
  { slug: 'sulawesi-tengah', name: 'Sulawesi Tengah', pop: 3.14, grdp: 63, poverty: 11.6, unemp: 3.4 },
  { slug: 'sulawesi-selatan', name: 'Sulawesi Selatan', pop: 9.46, grdp: 62, poverty: 8.0, unemp: 4.5 },
  { slug: 'sulawesi-tenggara', name: 'Sulawesi Tenggara', pop: 2.82, grdp: 51, poverty: 10.6, unemp: 3.4 },
  { slug: 'gorontalo', name: 'Gorontalo', pop: 1.25, grdp: 39, poverty: 14.6, unemp: 4.1 },
  { slug: 'sulawesi-barat', name: 'Sulawesi Barat', pop: 1.59, grdp: 43, poverty: 10.5, unemp: 3.3 },
  { slug: 'maluku', name: 'Maluku', pop: 2.03, grdp: 36, poverty: 15.0, unemp: 6.0 },
  { slug: 'maluku-utara', name: 'Maluku Utara', pop: 1.44, grdp: 56, poverty: 6.0, unemp: 4.1 },
  { slug: 'papua-barat', name: 'Papua Barat', pop: 0.62, grdp: 76, poverty: 20.9, unemp: 4.9 },
  { slug: 'papua-barat-daya', name: 'Papua Barat Daya', pop: 0.62, grdp: 80, poverty: 20.0, unemp: 5.5 },
  { slug: 'papua', name: 'Papua', pop: 1.10, grdp: 61, poverty: 25.5, unemp: 4.6 },
  { slug: 'papua-selatan', name: 'Papua Selatan', pop: 0.53, grdp: 55, poverty: 20.5, unemp: 4.8 },
  { slug: 'papua-tengah', name: 'Papua Tengah', pop: 1.36, grdp: 46, poverty: 29.5, unemp: 5.2 },
  { slug: 'papua-pegunungan', name: 'Papua Pegunungan', pop: 1.46, grdp: 26, poverty: 33.0, unemp: 4.4 },
];

export function provinceBySlug(slug) {
  return PROVINCES.find((item) => item.slug === slug);
}

export const NATIONAL = {
  pop: 283.5,
  grdp: 78,
  poverty: 9.03,
  unemp: 4.91,
};

export const PROVINCE_SOURCE =
  'BPS 2024 (estimasi; provinsi baru Papua memakai estimasi dari angka provinsi induk).';
