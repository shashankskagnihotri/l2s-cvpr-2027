(() => {
  const panel = document.querySelector('#leaderboard');
  const endpoint = panel.dataset.url;
  if (!endpoint) return;
  const status = panel.querySelector('#board-status');
  const scroll = panel.querySelector('.data');
  status.textContent = 'Open this section to load the latest standings.';
  let loading = false;
  async function refresh() {
    if (!panel.open || loading) return;
    loading = true;
    scroll.hidden = true;
    status.textContent = 'Loading development scores…';
    try {
      const response = await fetch(endpoint, {credentials: 'omit', cache: 'no-store', redirect: 'error',
        signal: AbortSignal.timeout(15000)});
      if (!response.ok) throw new Error('Leaderboard unavailable');
      const teams = await response.json();
      const body = document.createElement('tbody');
      const seen = new Set();
      let previous = Infinity;
      let place = 0;
      const number = n => {
        if (!Number.isFinite(n)) throw new Error('Missing score');
        return n.toFixed(4);
      };
      for (const [i, team] of teams.entries()) {
        const {score, ap, relative_gap, method, training_data, pretrained} = team;
        if (seen.has(team.team) || score > previous || !Number.isFinite(score) ||
            ![team.team,team.name,method,training_data,pretrained].every(s => typeof s === 'string' && s.trim())) {
          throw new Error('Invalid leaderboard');
        }
        seen.add(team.team);
        if (score !== previous) place = i + 1;
        previous = score;
        const row = body.insertRow();
        for (const value of [place, team.team + " · " + team.name, score.toFixed(2), ...[4,6,8].map(b => number(ap[b])),
            ...[4,6,8].map(b => number(relative_gap[b])), method, training_data, pretrained]) {
          row.insertCell().textContent = value;
        }
      }
      panel.querySelector('tbody').replaceWith(body);
      scroll.hidden = !teams.length;
      status.textContent = teams.length ? 'Best entry per team. Reopen this section to refresh.' :
        'No team has a score yet.';
    } catch (error) {
      status.textContent = 'The board is unavailable. Reopen this section to try again.';
      console.error(error);
    } finally {
      loading = false;
    }
  }
  panel.addEventListener('toggle', refresh);
  refresh();
})();
