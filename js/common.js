// Shared across every page: the affiliate click redirect builder and the
// compliance-notice loader, so the footer box is identical and pulled live
// from /api/compliance-notice on every page rather than hand-copied per file.

function clickUrl(bookmaker, fixtureId, outcome) {
  const params = new URLSearchParams({ bookmaker, fixtureId: fixtureId || '', outcome: outcome || '' });
  return `/api/click?${params}`;
}

async function loadCompliance() {
  const el = document.getElementById('complianceBox');
  if (!el) return;
  try {
    const res = await fetch('/api/compliance-notice');
    const data = await res.json();
    el.innerHTML = `<span class="badge18">18+</span> ${data.notice}`;
  } catch (err) {
    // fail quietly, compliance box keeps its default text
  }
}

document.addEventListener('DOMContentLoaded', loadCompliance);
