/* ============================================================================
   FIVE MASTERY STATES (Nov 2026). Pure functions (tools/simulate.mjs runs this same file).
   0 not introduced · 1 learning · 2 practising · 3 independent · 4 mastered.
   Every answer is kept per skill as [day, right, hinted] (the last 10). An answer after a miss, with a hint or in a
   fix-it round is "hinted": it counts as practising, never as mastery.
   - learning: fewer than 3 answers.
   - independent: 4 of the last 5 right with no help (Dec 2026: was 3 of the last 4).
   - mastered (Dec 2026, made harder for the team): 5 of the last 6 right with no help and the newest answer right
     with no help; and across the last 10 answers, the ones right with no help came on at least 3 different days,
     the newest at least 2 days after the oldest (a delayed check: she kept it, not just did it today).
     Before: 4 of the last 5 on 2 days.
   The window rolls, so a skill that slips drops back a state by itself. Stars map to states: practising 1,
   independent 2, mastered 3.
   ========================================================================== */
const MSTATE = ['not introduced', 'learning', 'practising', 'independent', 'mastered'];
function masteryState(h) {
  if (!h || !h.length) return 0; if (h.length < 3) return 1;
  const alone = x => x[1] && !x[2];
  const dayN = d => { const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(d); return m ? Math.round(Date.UTC(+m[1], m[2] - 1, +m[3]) / 864e5) : parseInt(String(d).replace(/\D/g, ''), 10) || 0; };
  const l6 = h.slice(-6), ok6 = l6.filter(alone);
  if (l6.length >= 6 && ok6.length >= 5 && alone(h[h.length - 1])) { const okAll = h.slice(-10).filter(alone), days = [...new Set(okAll.map(x => x[0]))]; if (days.length >= 3 && dayN(okAll[okAll.length - 1][0]) - dayN(okAll[0][0]) >= 2) return 4; }
  const l5 = h.slice(-5); if (l5.length >= 5 && l5.filter(alone).length >= 4) return 3;
  return 2;
}
const stateStars = s => s >= 4 ? 3 : s >= 3 ? 2 : s >= 2 ? 1 : 0;
if (typeof module !== 'undefined') module.exports = { masteryState, stateStars, MSTATE };
