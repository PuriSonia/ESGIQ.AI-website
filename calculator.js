'use strict';
/* Arithmetic scenario only: no predictive model, persistence, network, or enquiry data. */
(function () {
  const formatGBP = value => new Intl.NumberFormat('en-GB', {style:'currency',currency:'GBP',maximumFractionDigits:0}).format(value);
  function compare(capital, percentage, fee) {
    if (!Number.isFinite(capital) || capital < 1 || capital > 1e12 ||
        !Number.isFinite(percentage) || percentage < 0 || percentage > 100 ||
        !Number.isFinite(fee) || fee <= 0) return null;
    const exposure = capital * percentage / 100;
    return {exposure, fee, feePercent: fee / capital * 100, ratio: exposure / fee};
  }
  function percentLabel(p) {
    if (p > 0 && p < 0.001) return '<0.001%';
    return p.toFixed(3) + '%';
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = {compare, percentLabel, formatGBP};
  if (typeof document === 'undefined') return;
  const get = id => document.getElementById(id);
  const capital = get('capital-input'), loss = get('loss-input');
  if (!capital || !loss) return;
  const fee = Number(get('assessment-fee').dataset.fee);
  get('fee-value').textContent = formatGBP(fee);
  function update() {
    const percentage = loss.valueAsNumber;
    get('loss-label').textContent = percentage + '%';
    const results = compare(capital.valueAsNumber, percentage, fee);
    capital.setAttribute('aria-invalid', String(!results));
    get('capital-error').hidden = !!results;
    get('loss-value').textContent = results ? formatGBP(results.exposure) : '—';
    get('fee-percent').textContent = results ? percentLabel(results.feePercent) : '—';
    get('loss-ratio').textContent = results ? results.ratio.toLocaleString('en-GB',{minimumFractionDigits:1,maximumFractionDigits:1})+'×' : '—';
  }
  capital.addEventListener('input', update);
  loss.addEventListener('input', update);
  update();
})();
