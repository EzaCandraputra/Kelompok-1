/* ===== ZakatCare — script.js ===== */

/* ---- LANGUAGES ---- */
const translations = {
  id: {
    tagline: "Kalkulator Zakat Modern",
    history: "Riwayat",
    hero_badge: "Hitung Zakat dengan Mudah & Akurat",
    hero_title: "Kalkulator Zakat<br/><span class=\"gold-text\">Modern & Terpercaya</span>",
    hero_desc: "Tunaikan kewajiban zakat Anda dengan perhitungan yang tepat, mudah dipahami, dan sesuai syariat Islam.",
    tab_fitrah: "Fitrah",
    tab_mal: "Mal",
    tab_income: "Penghasilan",
    tab_gold: "Emas & Perak",
    tab_trade: "Perniagaan",
    fitrah_title: "Zakat Fitrah",
    fitrah_subtitle: "Ditunaikan di bulan Ramadan sebelum sholat Idul Fitri",
    fitrah_tip: "Zakat fitrah wajib bagi setiap Muslim yang mampu. Besarnya 1 sha' atau sekitar 2,5–3 kg beras per jiwa.",
    members_label: "Jumlah Anggota Keluarga",
    method_label: "Pilihan Pembayaran",
    rice_label: "Beras (kg)",
    money_label: "Uang (Rp)",
    unit_jiwa: "jiwa",
    rice_per_person: "Berat Beras per Jiwa (kg)",
    rice_price: "Harga Beras per kg",
    mal_title: "Zakat Mal (Harta)",
    mal_subtitle: "Zakat atas harta yang telah mencapai nisab dan haul",
    mal_tip: "Nisab zakat mal setara 85 gram emas. Haul adalah kepemilikan selama 1 tahun. Tarif zakat 2,5% dari total harta bersih.",
    savings_label: "Tabungan & Kas",
    gold_gram_label: "Emas (gram)",
    silver_gram_label: "Perak (gram)",
    property_label: "Properti/Investasi (opsional)",
    gold_price_label: "Harga Emas/gram (Rp)",
    debt_label: "Hutang",
    income_title: "Zakat Penghasilan",
    income_subtitle: "Zakat atas gaji, upah, dan pendapatan profesi",
    income_tip: "Nisab zakat penghasilan = 520 kg beras atau setara nilainya. Tarif 2,5% dari penghasilan bersih setelah pengeluaran pokok.",
    monthly_income: "Gaji / Penghasilan Bulanan",
    other_income: "Penghasilan Lain-lain (bonus, dll)",
    basic_expense: "Pengeluaran Pokok Bulanan",
    rice_price_nisab: "Harga Beras per kg (untuk nisab)",
    gold_title: "Zakat Emas & Perak",
    gold_subtitle: "Nisab emas 85gr, nisab perak 595gr",
    gold_tip: "Nisab emas = 85 gram. Nisab perak = 595 gram. Zakat yang dikeluarkan 2,5% dari total nilai setelah mencapai nisab dan haul 1 tahun.",
    gold_owned: "Emas yang Dimiliki (gram)",
    gold_price_per_gram: "Harga Emas per gram",
    silver_owned: "Perak yang Dimiliki (gram)",
    silver_price_per_gram: "Harga Perak per gram",
    trade_title: "Zakat Perniagaan",
    trade_subtitle: "Zakat atas usaha dagang dan perniagaan",
    trade_tip: "Zakat perniagaan dihitung dari modal + keuntungan - hutang dagang. Nisab setara 85 gram emas. Tarif 2,5%.",
    capital_label: "Modal Usaha",
    profit_label: "Keuntungan",
    stock_label: "Nilai Stok Barang",
    trade_debt_label: "Hutang Dagang",
    calc_btn: "Hitung Zakat",
    result_title: "Hasil Perhitungan",
    total_members: "Total Jiwa",
    total_zakat: "Total Zakat",
    nisab_progress: "Progress ke Nisab",
    total_assets: "Total Harta",
    nisab_value: "Nilai Nisab (85gr emas)",
    net_assets: "Harta Bersih",
    gross_income: "Total Penghasilan",
    net_income: "Penghasilan Bersih",
    nisab_month: "Nisab per Bulan",
    gold_value: "Nilai Emas",
    silver_value: "Nilai Perak",
    gold_nisab_status: "Status Nisab Emas",
    silver_nisab_status: "Status Nisab Perak",
    zakat_gold: "Zakat Emas (2.5%)",
    zakat_silver: "Zakat Perak (2.5%)",
    total_assets_trade: "Total Aset Dagang",
    net_trade: "Harta Perniagaan Bersih",
    save_btn: "Simpan",
    print_btn: "Print/PDF",
    history_title: "Riwayat Perhitungan",
    clear_history: "Hapus Semua",
    nisab_met: "✓ Sudah mencapai nisab — wajib zakat",
    nisab_unmet: "✗ Belum mencapai nisab — belum wajib zakat",
    toast_saved: "Hasil berhasil disimpan!",
    toast_cleared: "Riwayat dihapus!",
    toast_invalid: "Mohon isi semua kolom dengan benar.",
    history_empty: "Belum ada riwayat perhitungan.",
    fitrah_rice_label: "Total Beras",
    fitrah_money_label: "Nilai Uang",
  },
  en: {
    tagline: "Modern Zakat Calculator",
    history: "History",
    hero_badge: "Calculate Zakat Easily & Accurately",
    hero_title: "Zakat Calculator<br/><span class=\"gold-text\">Modern & Trusted</span>",
    hero_desc: "Fulfill your zakat obligation with accurate, easy-to-understand calculations that align with Islamic law.",
    tab_fitrah: "Fitrah",
    tab_mal: "Mal",
    tab_income: "Income",
    tab_gold: "Gold & Silver",
    tab_trade: "Commerce",
    fitrah_title: "Zakat Fitrah",
    fitrah_subtitle: "Paid in Ramadan before Eid al-Fitr prayers",
    fitrah_tip: "Zakat fitrah is obligatory for every capable Muslim. It is 1 sha' or approximately 2.5–3 kg of rice per person.",
    members_label: "Number of Family Members",
    method_label: "Payment Method",
    rice_label: "Rice (kg)",
    money_label: "Money (IDR)",
    unit_jiwa: "persons",
    rice_per_person: "Rice Weight per Person (kg)",
    rice_price: "Rice Price per kg",
    mal_title: "Zakat Mal (Wealth)",
    mal_subtitle: "Zakat on wealth that has reached nisab and haul",
    mal_tip: "Nisab for zakat mal equals 85 grams of gold. Haul is ownership for 1 year. Rate is 2.5% of net wealth.",
    savings_label: "Savings & Cash",
    gold_gram_label: "Gold (grams)",
    silver_gram_label: "Silver (grams)",
    property_label: "Property/Investment (optional)",
    gold_price_label: "Gold Price/gram (IDR)",
    debt_label: "Debts",
    income_title: "Income Zakat",
    income_subtitle: "Zakat on salary, wages, and professional income",
    income_tip: "Nisab for income zakat = 520 kg of rice or its equivalent. Rate is 2.5% of net income after basic expenses.",
    monthly_income: "Monthly Salary / Income",
    other_income: "Other Income (bonus, etc.)",
    basic_expense: "Monthly Basic Expenses",
    rice_price_nisab: "Rice Price per kg (for nisab)",
    gold_title: "Zakat on Gold & Silver",
    gold_subtitle: "Gold nisab: 85gr, Silver nisab: 595gr",
    gold_tip: "Gold nisab = 85 grams. Silver nisab = 595 grams. Zakat is 2.5% of total value after reaching nisab for 1 year.",
    gold_owned: "Gold Owned (grams)",
    gold_price_per_gram: "Gold Price per gram",
    silver_owned: "Silver Owned (grams)",
    silver_price_per_gram: "Silver Price per gram",
    trade_title: "Commerce Zakat",
    trade_subtitle: "Zakat on trade and commerce",
    trade_tip: "Commerce zakat is calculated from capital + profit - trade debt. Nisab equals 85 grams of gold. Rate: 2.5%.",
    capital_label: "Business Capital",
    profit_label: "Profit",
    stock_label: "Inventory Value",
    trade_debt_label: "Trade Debt",
    calc_btn: "Calculate Zakat",
    result_title: "Calculation Result",
    total_members: "Total Persons",
    total_zakat: "Total Zakat",
    nisab_progress: "Progress to Nisab",
    total_assets: "Total Assets",
    nisab_value: "Nisab Value (85gr gold)",
    net_assets: "Net Assets",
    gross_income: "Total Income",
    net_income: "Net Income",
    nisab_month: "Monthly Nisab",
    gold_value: "Gold Value",
    silver_value: "Silver Value",
    gold_nisab_status: "Gold Nisab Status",
    silver_nisab_status: "Silver Nisab Status",
    zakat_gold: "Gold Zakat (2.5%)",
    zakat_silver: "Silver Zakat (2.5%)",
    total_assets_trade: "Total Trade Assets",
    net_trade: "Net Trade Wealth",
    save_btn: "Save",
    print_btn: "Print/PDF",
    history_title: "Calculation History",
    clear_history: "Clear All",
    nisab_met: "✓ Nisab reached — zakat is obligatory",
    nisab_unmet: "✗ Nisab not yet reached — not yet obligatory",
    toast_saved: "Result saved successfully!",
    toast_cleared: "History cleared!",
    toast_invalid: "Please fill in all fields correctly.",
    history_empty: "No calculation history yet.",
    fitrah_rice_label: "Total Rice",
    fitrah_money_label: "Money Value",
  }
};

let lang = localStorage.getItem('zakat_lang') || 'id';
let lastResults = {};

/* ---- INIT ---- */
document.addEventListener('DOMContentLoaded', () => {
  applyTheme(localStorage.getItem('zakat_theme') || 'light');
  applyLang(lang);
  setupRpInputs();
  setupFitrahToggle();
  setupTabs();
});

/* ---- THEME ---- */
document.getElementById('themeToggle').addEventListener('click', () => {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  applyTheme(isDark ? 'light' : 'dark');
});
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('zakat_theme', theme);
}

/* ---- LANGUAGE ---- */
document.getElementById('langBtn').addEventListener('click', () => {
  lang = lang === 'id' ? 'en' : 'id';
  localStorage.setItem('zakat_lang', lang);
  applyLang(lang);
});

function applyLang(l) {
  const t = translations[l];
  document.getElementById('langLabel').textContent = l === 'id' ? 'EN' : 'ID';
  document.getElementById('taglineText').textContent = t.tagline;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) el.innerHTML = t[key];
  });
}

function t(key) {
  return translations[lang][key] || key;
}

/* ---- TABS ---- */
function setupTabs() {
  document.querySelectorAll('.nav-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.nav-tab').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.calc-section').forEach(s => s.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(btn.dataset.tab).classList.add('active');
    });
  });
}

/* ---- RUPIAH FORMAT ---- */
function toRaw(str) {
  return parseInt((str + '').replace(/\D/g, '')) || 0;
}
function formatRp(num) {
  return Math.floor(num).toLocaleString('id-ID');
}
function setupRpInputs() {
  document.querySelectorAll('.input-wrap.rp input[type="text"]').forEach(input => {
    const initial = input.getAttribute('data-raw') || toRaw(input.value);
    input.value = initial > 0 ? formatRp(initial) : '';
    input.addEventListener('input', function () {
      const raw = toRaw(this.value);
      const pos = this.selectionStart;
      this.value = raw > 0 ? formatRp(raw) : '';
      try { this.setSelectionRange(pos, pos); } catch (e) {}
    });
  });
}
function getRpVal(id) {
  return toRaw(document.getElementById(id).value);
}
function getNumVal(id) {
  return parseFloat(document.getElementById(id).value) || 0;
}

/* ---- FITRAH TOGGLE ---- */
function setupFitrahToggle() {
  document.querySelectorAll('input[name="fitrahType"]').forEach(r => {
    r.addEventListener('change', () => {
      const isBeras = r.value === 'beras' && r.checked;
      document.getElementById('riceKgGroup').classList.toggle('hidden', r.value === 'uang' && r.checked);
      document.getElementById('riceMoneyGroup').classList.toggle('hidden', r.value === 'beras' && r.checked);
    });
  });
}

/* ---- VALIDATE ---- */
function validate(...vals) {
  for (const v of vals) {
    if (v === null || v === undefined || isNaN(v) || v < 0) return false;
  }
  return true;
}

/* ===== CALCULATORS ===== */

/* ---- FITRAH ---- */
function calcFitrah() {
  const members = getNumVal('fitrahMembers');
  const type = document.querySelector('input[name="fitrahType"]:checked').value;

  if (!validate(members) || members < 1) { showToast(t('toast_invalid')); return; }

  const kgPerPerson = getNumVal('fitrahKgPerPerson');
  const ricePrice = getRpVal('fitrahRicePrice');

  let resultHTML = '';
  const panel = document.getElementById('fitrahResult');
  panel.style.display = 'block';

  document.getElementById('fitrahMembersOut').textContent = members + ' ' + t('unit_jiwa');

  if (type === 'beras') {
    const totalKg = members * kgPerPerson;
    document.getElementById('fitrahRiceLabel').textContent = t('fitrah_rice_label');
    document.getElementById('fitrahRiceOut').textContent = totalKg.toFixed(1) + ' kg';
    document.getElementById('fitrahTotalOut').textContent = totalKg.toFixed(1) + ' kg beras';
    lastResults['fitrah'] = { type: 'Zakat Fitrah', amount: totalKg.toFixed(1) + ' kg beras', members, kgPerPerson };
  } else {
    if (!validate(ricePrice) || ricePrice < 1) { showToast(t('toast_invalid')); return; }
    const kgTotal = members * 2.5;
    const total = kgTotal * ricePrice;
    document.getElementById('fitrahRiceLabel').textContent = t('fitrah_money_label');
    document.getElementById('fitrahRiceOut').textContent = 'Rp ' + formatRp(kgTotal * ricePrice / members) + ' / jiwa';
    document.getElementById('fitrahTotalOut').textContent = 'Rp ' + formatRp(total);
    lastResults['fitrah'] = { type: 'Zakat Fitrah', amount: 'Rp ' + formatRp(total), members, ricePrice };
  }
}

/* ---- MAL ---- */
function calcMal() {
  const savings = getRpVal('malSavings');
  const goldGr = getNumVal('malGold');
  const silverGr = getNumVal('malSilver');
  const property = getRpVal('malProperty');
  const goldPrice = getRpVal('malGoldPrice');
  const debt = getRpVal('malDebt');

  if (!validate(savings, goldGr, silverGr, property, goldPrice, debt)) { showToast(t('toast_invalid')); return; }

  const NISAB_GOLD_GR = 85;
  const goldVal = goldGr * goldPrice;
  const silverVal = silverGr * 11000;
  const totalAssets = savings + goldVal + silverVal + property;
  const netAssets = Math.max(0, totalAssets - debt);
  const nisab = NISAB_GOLD_GR * goldPrice;
  const hasNisab = netAssets >= nisab;
  const zakat = hasNisab ? netAssets * 0.025 : 0;

  const panel = document.getElementById('malResult');
  panel.style.display = 'block';

  document.getElementById('malTotalAssets').textContent = 'Rp ' + formatRp(totalAssets);
  document.getElementById('malNisabVal').textContent = 'Rp ' + formatRp(nisab);
  document.getElementById('malNetAssets').textContent = 'Rp ' + formatRp(netAssets);
  document.getElementById('malTotalOut').textContent = hasNisab ? 'Rp ' + formatRp(zakat) : t('nisab_unmet').replace('✗ ','');

  const pct = Math.min(100, Math.round((netAssets / nisab) * 100));
  setNisabBar('mal', pct, hasNisab);

  lastResults['mal'] = { type: 'Zakat Mal', amount: hasNisab ? 'Rp ' + formatRp(zakat) : 'Belum wajib', netAssets, nisab };
}

/* ---- INCOME ---- */
function calcIncome() {
  const salary = getRpVal('incomeSalary');
  const other = getRpVal('incomeOther');
  const expense = getRpVal('incomeExpense');
  const ricePrice = getRpVal('incomeRicePrice');

  if (!validate(salary, other, expense, ricePrice) || ricePrice < 1) { showToast(t('toast_invalid')); return; }

  const totalIncome = salary + other;
  const netIncome = Math.max(0, totalIncome - expense);
  const nisabMonth = 520 * ricePrice / 12;
  const hasNisab = netIncome >= nisabMonth;
  const zakat = hasNisab ? netIncome * 0.025 : 0;

  const panel = document.getElementById('incomeResult');
  panel.style.display = 'block';

  document.getElementById('incomeTotalIn').textContent = 'Rp ' + formatRp(totalIncome);
  document.getElementById('incomeNet').textContent = 'Rp ' + formatRp(netIncome);
  document.getElementById('incomeNisabVal').textContent = 'Rp ' + formatRp(nisabMonth);
  document.getElementById('incomeTotalOut').textContent = hasNisab ? 'Rp ' + formatRp(zakat) : t('nisab_unmet').replace('✗ ', '');

  const pct = Math.min(100, Math.round((netIncome / nisabMonth) * 100));
  setNisabBar('income', pct, hasNisab);

  lastResults['penghasilan'] = { type: 'Zakat Penghasilan', amount: hasNisab ? 'Rp ' + formatRp(zakat) : 'Belum wajib', netIncome, nisabMonth };
}

/* ---- GOLD ---- */
function calcGold() {
  const goldGr = getNumVal('goldGram');
  const goldPrice = getRpVal('goldPrice');
  const silverGr = getNumVal('silverGram');
  const silverPrice = getRpVal('silverPrice');

  if (!validate(goldGr, goldPrice, silverGr, silverPrice)) { showToast(t('toast_invalid')); return; }

  const NISAB_GOLD = 85;
  const NISAB_SILVER = 595;

  const goldVal = goldGr * goldPrice;
  const silverVal = silverGr * silverPrice;
  const goldHasNisab = goldGr >= NISAB_GOLD;
  const silverHasNisab = silverGr >= NISAB_SILVER;
  const goldZakat = goldHasNisab ? goldVal * 0.025 : 0;
  const silverZakat = silverHasNisab ? silverVal * 0.025 : 0;

  const panel = document.getElementById('emasResult');
  panel.style.display = 'block';

  document.getElementById('goldValueOut').textContent = 'Rp ' + formatRp(goldVal);
  document.getElementById('silverValueOut').textContent = 'Rp ' + formatRp(silverVal);

  const goldStatus = document.getElementById('goldNisabStatus');
  const silverStatus = document.getElementById('silverNisabStatus');
  goldStatus.textContent = goldGr > 0 ? (goldHasNisab ? `✓ ${goldGr}gr ≥ 85gr` : `✗ ${goldGr}gr < 85gr`) : '—';
  goldStatus.style.color = goldHasNisab ? 'var(--green)' : '#ef4444';
  silverStatus.textContent = silverGr > 0 ? (silverHasNisab ? `✓ ${silverGr}gr ≥ 595gr` : `✗ ${silverGr}gr < 595gr`) : '—';
  silverStatus.style.color = silverHasNisab ? 'var(--green)' : '#ef4444';

  document.getElementById('goldZakatOut').textContent = goldGr > 0 ? (goldHasNisab ? 'Rp ' + formatRp(goldZakat) : 'Belum nisab') : '—';
  document.getElementById('silverZakatOut').textContent = silverGr > 0 ? (silverHasNisab ? 'Rp ' + formatRp(silverZakat) : 'Belum nisab') : '—';

  const total = goldZakat + silverZakat;
  lastResults['emas'] = { type: 'Zakat Emas & Perak', amount: (goldZakat + silverZakat) > 0 ? 'Rp ' + formatRp(total) : 'Belum wajib', goldGr, silverGr };
}

/* ---- TRADE ---- */
function calcTrade() {
  const capital = getRpVal('tradeCapital');
  const profit = getRpVal('tradeProfit');
  const stock = getRpVal('tradeStock');
  const debt = getRpVal('tradeDebt');
  const goldPrice = getRpVal('tradeGoldPrice');

  if (!validate(capital, profit, stock, debt, goldPrice) || goldPrice < 1) { showToast(t('toast_invalid')); return; }

  const NISAB_GOLD_GR = 85;
  const totalAssets = capital + profit + stock;
  const netTrade = Math.max(0, totalAssets - debt);
  const nisab = NISAB_GOLD_GR * goldPrice;
  const hasNisab = netTrade >= nisab;
  const zakat = hasNisab ? netTrade * 0.025 : 0;

  const panel = document.getElementById('perniagaanResult');
  panel.style.display = 'block';

  document.getElementById('tradeTotalAssets').textContent = 'Rp ' + formatRp(totalAssets);
  document.getElementById('tradeNisabVal').textContent = 'Rp ' + formatRp(nisab);
  document.getElementById('tradeNet').textContent = 'Rp ' + formatRp(netTrade);
  document.getElementById('tradeTotalOut').textContent = hasNisab ? 'Rp ' + formatRp(zakat) : t('nisab_unmet').replace('✗ ', '');

  const pct = Math.min(100, Math.round((netTrade / nisab) * 100));
  setNisabBar('trade', pct, hasNisab);

  lastResults['perniagaan'] = { type: 'Zakat Perniagaan', amount: hasNisab ? 'Rp ' + formatRp(zakat) : 'Belum wajib', netTrade, nisab };
}

/* ---- NISAB BAR ---- */
function setNisabBar(prefix, pct, met) {
  const bar = document.getElementById(prefix + 'NisabBar');
  const pctEl = document.getElementById(prefix + 'NisabPct');
  const status = document.getElementById(prefix + 'NisabStatus');
  bar.style.width = pct + '%';
  bar.classList.toggle('exceeded', met);
  pctEl.textContent = pct + '%';
  status.textContent = met ? t('nisab_met') : t('nisab_unmet');
  status.className = 'nisab-status ' + (met ? 'met' : 'unmet');
}

/* ===== SAVE & HISTORY ===== */
function saveResult(key) {
  if (!lastResults[key]) { showToast(t('toast_invalid')); return; }
  const history = JSON.parse(localStorage.getItem('zakat_history') || '[]');
  history.unshift({
    ...lastResults[key],
    date: new Date().toLocaleString('id-ID'),
    id: Date.now()
  });
  localStorage.setItem('zakat_history', JSON.stringify(history.slice(0, 50)));
  showToast(t('toast_saved'));
}

function openHistory() {
  const modal = document.getElementById('historyModal');
  modal.classList.add('open');
  renderHistory();
}
function closeHistory() {
  document.getElementById('historyModal').classList.remove('open');
}
document.getElementById('historyBtn').addEventListener('click', openHistory);
document.getElementById('historyModal').addEventListener('click', function(e) {
  if (e.target === this) closeHistory();
});

function renderHistory() {
  const history = JSON.parse(localStorage.getItem('zakat_history') || '[]');
  const list = document.getElementById('historyList');
  if (!history.length) {
    list.innerHTML = `<div class="history-empty">
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><line x1="12" y1="7" x2="12" y2="12"/><line x1="12" y1="12" x2="15" y2="14"/></svg>
      <p>${t('history_empty')}</p>
    </div>`;
    return;
  }
  list.innerHTML = history.map(item => `
    <div class="history-item" id="hist-${item.id}">
      <div class="history-item-left">
        <div class="history-type">${item.type}</div>
        <div class="history-amount">${item.amount}</div>
        <div class="history-date">${item.date}</div>
      </div>
      <button class="history-delete" onclick="deleteHistoryItem(${item.id})">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
      </button>
    </div>
  `).join('');
}

function deleteHistoryItem(id) {
  let history = JSON.parse(localStorage.getItem('zakat_history') || '[]');
  history = history.filter(h => h.id !== id);
  localStorage.setItem('zakat_history', JSON.stringify(history));
  renderHistory();
}

function clearHistory() {
  if (!confirm('Yakin ingin menghapus semua riwayat?')) return;
  localStorage.removeItem('zakat_history');
  renderHistory();
  showToast(t('toast_cleared'));
}

/* ===== PRINT / PDF ===== */
function printResult(key) {
  const typeNames = {
    fitrah: 'Zakat Fitrah',
    mal: 'Zakat Mal (Harta)',
    penghasilan: 'Zakat Penghasilan',
    emas: 'Zakat Emas & Perak',
    perniagaan: 'Zakat Perniagaan'
  };
  const panelId = {
    fitrah: 'fitrahResult',
    mal: 'malResult',
    penghasilan: 'incomeResult',
    emas: 'emasResult',
    perniagaan: 'perniagaanResult'
  };
  const panel = document.getElementById(panelId[key]);
  if (!panel || panel.style.display === 'none') { showToast('Hitung zakat terlebih dahulu.'); return; }

  const printContent = panel.outerHTML;
  const w = window.open('', '_blank');
  w.document.write(`<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8"/>
<title>ZakatCare — ${typeNames[key]}</title>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap" rel="stylesheet"/>
<style>
  body { font-family: 'Plus Jakarta Sans', sans-serif; padding: 40px; max-width: 600px; margin: 0 auto; color: #0f172a; }
  h1 { font-size: 22px; font-weight: 800; color: #16a34a; margin-bottom: 4px; }
  .sub { font-size: 13px; color: #6b7280; margin-bottom: 28px; }
  .result-header { display: flex; align-items: center; gap: 8px; font-size: 15px; font-weight: 700; color: #16a34a; padding-bottom: 12px; border-bottom: 1px solid #e5e7eb; margin-bottom: 16px; }
  .result-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 20px; }
  .result-item { border: 1px solid #e5e7eb; border-radius: 8px; padding: 14px; }
  .result-item.highlight { grid-column: span 2; background: #f0fdf4; border-color: #86efac; }
  .result-label { display: block; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: .05em; color: #6b7280; margin-bottom: 5px; }
  .result-value { font-size: 15px; font-weight: 700; color: #0f172a; }
  .result-value.gold { font-size: 20px; color: #92680e; }
  .nisab-bar-wrap { margin-bottom: 20px; }
  .nisab-labels { display: flex; justify-content: space-between; font-size: 12px; font-weight: 600; color: #6b7280; margin-bottom: 7px; }
  .nisab-bar { height: 8px; background: #f3f4f6; border-radius: 99px; overflow: hidden; margin-bottom: 6px; }
  .nisab-fill { height: 100%; background: linear-gradient(90deg,#16a34a,#86efac); border-radius: 99px; }
  .nisab-fill.exceeded { background: linear-gradient(90deg,#92680e,#C8A951); }
  .nisab-status { font-size: 12px; font-weight: 600; }
  .nisab-status.met { color: #16a34a; }
  .nisab-status.unmet { color: #ef4444; }
  .result-actions { display: none; }
  .footer { margin-top: 36px; padding-top: 16px; border-top: 1px solid #e5e7eb; font-size: 12px; color: #9ca3af; text-align: center; }
  @media print { button { display: none !important; } }
</style>
</head>
<body>
  <h1>ZakatCare</h1>
  <p class="sub">${typeNames[key]} — Dicetak pada ${new Date().toLocaleString('id-ID')}</p>
  ${printContent}
  <p class="footer">Dokumen ini digenerate oleh ZakatCare — Kalkulator Zakat Modern</p>
  <script>window.onload = () => { window.print(); }<\/script>
</body>
</html>`);
  w.document.close();
}

/* ===== TOAST ===== */
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}