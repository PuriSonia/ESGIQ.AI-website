'use strict';
(() => {
  const p = window.ESGIQ_CONFIG?.privacy;
  if (!p || !['controller','contact','retention','processing'].every(k => typeof p[k] === 'string' && p[k].trim())) return;
  const section = document.querySelector('#privacy-config');
  section.replaceChildren();
  for (const line of [p.controller,'Privacy contact: '+p.contact,'Enquiry retention: '+p.retention,'Lawful basis and international transfers: '+p.processing]) {
    const el=document.createElement('p');el.textContent=line;section.append(el);
  }
})();
