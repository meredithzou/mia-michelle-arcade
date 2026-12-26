(() => {
  'use strict';
  const storageKey = 'arcade-family-journal-unlocked-v1';
  const expectedDigest = 'd818f221cbcb7016316f8a918c9a9967eb7d71ec54785211ec1d0a9ba7923dcd';

  function isUnlocked() {
    for (const storageName of ['localStorage', 'sessionStorage']) {
      try {
        if (window[storageName].getItem(storageKey) === 'yes') return true;
      } catch {}
    }
    return false;
  }

  function rememberUnlock() {
    for (const storageName of ['localStorage', 'sessionStorage']) {
      try {
        window[storageName].setItem(storageKey, 'yes');
        return;
      } catch {}
    }
    throw new Error('Storage is unavailable');
  }

  async function matchesPasscode(value) {
    const bytes = new TextEncoder().encode(value.trim());
    const hash = await crypto.subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, '0')).join('') === expectedDigest;
  }

  window.FamilyJournalAccess = { isUnlocked };
  const form = document.getElementById('family-access');
  if (!form) return;

  function showJournals() {
    document.getElementById('family-gate').hidden = true;
    document.getElementById('family-cards').hidden = false;
  }

  if (isUnlocked()) showJournals();
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const field = form.elements.passcode;
    const submit = form.querySelector('button[type=submit]');
    const status = document.getElementById('family-status');
    submit.disabled = true;
    status.textContent = '';
    try {
      if (!(await matchesPasscode(field.value))) {
        status.textContent = 'That passcode didn’t match. Try again.';
        field.select();
        return;
      }
      rememberUnlock();
      form.reset();
      showJournals();
      document.querySelector('#family-cards a').focus();
    } catch {
      status.textContent = 'The journal could not open. Use the HTTPS site and allow browser storage.';
    } finally {
      submit.disabled = false;
    }
  });
})();
