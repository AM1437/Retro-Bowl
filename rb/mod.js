(() => {
  document.title = 'Supreme Retro Bowl';
  if (location.hash === '#career-check') return;
  const game = document.querySelector('iframe');
  const font = document.createElement('link');
  font.rel = 'stylesheet';
  font.href = 'https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap';
  document.head.append(font);
  const host = document.body.appendChild(document.createElement('div'));
  const root = host.attachShadow({mode:'open'});
  root.innerHTML = `
    <style>
      :host {position:fixed;inset:0;z-index:1000;background:black;color:white;overflow:auto;display:flex;font:clamp(10px,min(2vw,3vh),24px)/1.5 'Press Start 2P',monospace;text-align:center}
      :host([hidden]),[hidden]{display:none!important}
      main {margin:auto;width:min(92vw,126vh,1080px);padding:16px 0}
      h1 {font:inherit;font-size:1.5em;margin:0 0 .6em;white-space:nowrap;letter-spacing:-.04em}
      i {display:inline-block;width:.88em;height:.88em;background:#fff;clip-path:polygon(36% 0,64% 0,64% 28%,100% 28%,100% 50%,78% 50%,78% 70%,88% 70%,88% 100%,66% 100%,66% 85%,34% 85%,34% 100%,12% 100%,12% 70%,22% 70%,22% 50%,0 50%,0 28%,36% 28%)}
      i:first-child {background:#e03446} i:last-child {background:#4668ec}
      section,button {background:#3e66ef;color:white;border:clamp(3px,.55vh,6px) solid white;border-radius:7px}
      section {padding:clamp(18px,6vh,64px) 7%}
      h2 {font:inherit;font-size:.85em;color:#ffdf66;text-shadow:0 3px #193994;margin:0 0 2em;display:flex;align-items:center;gap:1.2em}
      h2:before,h2:after{content:'';height:4px;background:white;flex:1}
      nav {display:flex;gap:7%;justify-content:center}
      button {cursor:pointer;font:inherit;box-shadow:-.18em .24em #242637;padding:.65em 1em;touch-action:manipulation}
      nav button {width:46%;display:grid;justify-items:center;align-items:center;gap:1em;padding:1.35em .25em}
      button:hover,button:focus-visible {background:#2850d3;border-color:#ffe67a;outline:none}
      button:active {transform:translateY(4px);box-shadow:none}
      svg {width:5em;height:4em;shape-rendering:crispEdges}
      #slots {padding:4% 5%;container-type:inline-size}
      ol {list-style:none;padding:0;margin:0;display:grid;gap:2.8cqw}
      li {display:grid;grid-template-columns:10% 52% 29%;justify-content:space-between;align-items:center;font-size:2.25cqw}
      .slot,li button {height:10cqw;box-sizing:border-box;border:clamp(2px,.56cqw,6px) solid #fff;border-radius:.95cqw}
      .slot {position:relative;display:grid;place-items:center;min-width:0}
      .slot b {position:absolute;top:0;transform:translateY(-60%);padding:0 .5em;background:#3e66ef;font-weight:400}
      .slot span {font-size:.72em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:95%;margin-top:.5em}
      li button:disabled {opacity:1;cursor:default;padding:0;background:#3e66ef;color:white;border-color:white;transform:none;box-shadow:-.38cqw .65cqw #242637}
      li button.remove:disabled {background:#212121;color:#444;border-color:#474747;box-shadow:none;font-size:4cqw}
      footer:not([hidden]) {display:flex;align-items:center;justify-content:space-between;gap:1em;margin-top:1em}
      footer p {font-size:max(9px,.54em);line-height:1.7;text-align:right}
      #back {font-size:.7em;min-height:42px}
      @media(max-aspect-ratio:4/5){nav{flex-direction:column;gap:22px}nav button{width:100%;font-size:1.5em}h1{font-size:4.4vw}h2{font-size:1.15em}
        ol{gap:5cqw}li{font-size:2.55cqw;grid-template-columns:12% 51% 31%}.slot,li button{height:13cqw}#back{font-size:10px}}
    </style>
    <main>
      <h1><i></i> SUPREME RETRO BOWL <i></i></h1>
      <section id="modes"><h2>SELECT MODE</h2><nav>
        <button id="career"><svg aria-hidden="true" viewBox="0 0 30 24">
          <path fill="#192757" d="M7 2h13v2h4v3h3v10h-6v2h7v5H7v-3H3v-4H1V9h2V5h4z"/>
          <path fill="white" d="M8 3h11v2h4v3h2v4H15v8H7v-2H4V8h2V5h2z"/>
          <path fill="#ed3947" d="M15 3h4v2h3v3h2v3h-4V8h-2V6h-3z"/>
          <path fill="#21326b" d="M9 12h4v4H9z"/><path fill="#b9d5ff" d="M5 16h4v2h6v2H7v-2H5zM16 16h11v2H16zM14 21h14v2H14zM25 18h2v3h-2zM18 18h2v3h-2z"/>
        </svg>CAREER</button>
        <button id="coach"><svg aria-hidden="true" viewBox="0 0 30 24">
          <path fill="#192757" d="M5 2h20v22H5zM11 0h8v5h-8z"/><path fill="#ffbe57" d="M6 3h18v20H6z"/><path fill="#174f47" d="M8 5h14v16H8z"/><path fill="#dceaff" d="M11 2h8v4h-8zM13 1h4v3h-4z"/>
          <path fill="none" stroke="white" stroke-width="1.4" d="M10 16l3 3m0-3l-3 3m7-2h3v2h-3zM11 14v-3h8m-3-3l3 3-3 3"/>
        </svg>COACH</button>
      </nav></section>
      <section id="slots" aria-label="Career saves" hidden><ol></ol></section>
      <footer hidden><button id="back">BACK</button><p>Player creation coming soon</p></footer>
    </main>`;
  const find = selector => root.querySelector(selector);
  function display(mode) {
    const coach = mode === 'coach';
    host.hidden = coach;
    game.inert = !coach;
    if (coach) { game.focus(); return; }
    find('#modes').hidden = mode === 'career';
    find('#slots').hidden = find('footer').hidden = mode !== 'career';
    if (mode === 'career') {
      const list = find('ol');
      list.replaceChildren();
      for (let slot = 1; slot <= 5; slot++) {
        const row = document.createElement('li');
        row.innerHTML = '<button class="remove" disabled aria-label="Delete save">X</button>' +
          '<div class="slot"><b></b><span></span></div><button disabled>NEW GAME</button>';
        row.querySelector('b').textContent = 'SAVE ' + slot;
        const value = row.querySelector('span');
        try {
          const p = window.TuffCareer.load(slot)?.player;
          if (p) {
            value.textContent = [p.name,p.position,p.team].join(' / ');
            row.lastElementChild.textContent = 'CONTINUE';
          }
        } catch {
          value.textContent = 'UNAVAILABLE';
          row.lastElementChild.textContent = 'LOCKED';
        }
        list.append(row);
      }
      find('#back').focus();
    } else if (mode === 'home') find('#career').focus();
  }
  for (const mode of ['career','coach']) {
    find('#' + mode).onclick = () => {
      history.pushState({mode},'');
      display(mode);
    };
  }
  find('#back').onclick = () => history.back();
  window.addEventListener('popstate', e => display(e.state?.mode || 'home'));
  root.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !find('#slots').hidden) history.back();
  });
  history.replaceState(null,'');
  display('start');
})();

// Career data v1. The base game owns RetroBowl.0.*; this module never writes there.
(() => {
  "use strict";
  const prefix = "tuff.retro-bowl.career.";
  const valid = (condition, message) => {
    if (!condition) throw new Error(message);
  };
  const integer = (n, min = 0, max = Number.MAX_SAFE_INTEGER) => {
    valid(Number.isSafeInteger(n) && n >= min && n <= max, "Number out of range");
    return n;
  };
  function label(s) {
    valid(typeof s === "string" && s.trim().length && s.length <= 80, "Invalid label");
    return s.trim();
  }
  function record(value) {
    valid(value && typeof value === "object" && !Array.isArray(value), "Expected an object");
    return value;
  }
  function ratings(data) {
    const result = {};
    for (const [key, value] of Object.entries(record(data))) {
      valid(/^[a-z][a-z0-9_]{0,31}$/i.test(key) && !(key in Object.prototype), "Invalid rating");
      result[key] = integer(value, 0, 100);
    }
    return result;
  }
  const counters = [
    "passAttempts", "completions", "passYards", "passTD", "interceptions",
    "carries", "rushYards", "rushTD", "targets", "receptions", "receivingYards",
    "receivingTD", "fumbles", "tackles", "sacks", "picks", "fieldGoals", "extraPoints"
  ];
  function blankStats() {
    return { games: 0, ...Object.fromEntries(counters.map(k => [k, 0])) };
  }
  function start(profile) {
    const { name, position, team, attributes = {}, xpPerLevel = 100 } = record(profile);
    return {
      name: label(name), position: label(position), team: label(team),
      attributes: ratings(attributes), xpPerLevel: integer(xpPerLevel, 1),
      xp: 0, level: 1, season: 1, week: 1, stats: blankStats(), seasonStats: blankStats(),
      seasons: [], teams: [{ season: 1, week: 1, team: label(team) }],
      contracts: [], contract: null
    };
  }
  function addGame(player, event) {
    const { stats = {}, xp = 0 } = event;
    const delta = blankStats();
    for (const [key, n] of Object.entries(record(stats))) {
      valid(counters.includes(key), "Unknown stat");
      delta[key] = integer(n, key.endsWith("Yards") ? -10000 : 0, 10000);
    }
    valid(delta.completions <= delta.passAttempts, "Too many completions");
    if (Object.hasOwn(stats, "targets")) valid(delta.receptions <= delta.targets, "Too many catches");
    delta.games = 1;
    for (const key of Object.keys(delta)) {
      for (const total of [player.stats, player.seasonStats]) {
        total[key] = integer(total[key] + delta[key], Number.MIN_SAFE_INTEGER);
      }
    }
    player.xp = integer(player.xp + integer(xp), 0, Number.MAX_SAFE_INTEGER - 1);
    player.level = 1 + Math.floor(player.xp / player.xpPerLevel);
    player.week++;
  }
  function replay(data) {
    const player = start(data.profile);
    const ids = new Set();
    valid(Array.isArray(data.events), "Invalid history");
    for (const entry of data.events) {
      const { type, id } = record(entry);
      const key = label(id);
      valid(!ids.has(key), "Duplicate event");
      ids.add(key);
      const when = { season: player.season, week: player.week };
      switch (type) {
        case "game":
          addGame(player, entry);
          break;
        case "bye":
          player.week++;
          break;
        case "attributes":
          Object.assign(player.attributes, ratings(entry.values));
          break;
        case "sign": {
          const team = label(entry.team);
          if (team !== player.team) {
            player.team = team;
            player.teams.push({ ...when, team });
          }
          player.contract = { ...when, team, seasons: integer(entry.seasons, 1, 99),
            annualSalary: integer(entry.annualSalary) };
          player.contracts.push(player.contract);
          break;
        }
        case "nextSeason":
          player.seasons.push({ season: player.season, team: player.team, stats: player.seasonStats });
          player.season++;
          player.week = 1;
          player.seasonStats = blankStats();
          if (player.contract && player.season >= player.contract.season + player.contract.seasons) {
            player.contract = null;
          }
          break;
        default:
          throw new Error("Unknown career event");
      }
    }
    return player;
  }

  // Alternate between two complete snapshots. A failed write leaves the last good one intact.
  function readPair(storage, base) {
    const copies = [];
    let damaged = false;
    for (const suffix of [".a", ".b"]) {
      const key = base + suffix;
      const raw = storage.getItem(key);
      if (raw === null) continue;
      let data;
      try { data = JSON.parse(raw); } catch { damaged = true; continue; }
      if (data?.version != null && data.version !== 1) throw new Error("Unsupported career version");
      try {
        valid(data.version === 1 && data.slot === base, "Invalid save");
        integer(data.revision, 1);
        const player = replay(data);
        copies.push({ key, data, player });
      } catch { damaged = true; }
    }
    valid(!damaged || copies.length, "Career unreadable. Both copies preserved.");
    copies.sort((a, b) => b.data.revision - a.data.revision);
    const [current, previous] = copies;
    const view = current ? {
      revision: current.data.revision, recovered: damaged, canUndo: !!previous,
      player: current.player
    } : null;
    return { current, previous, view };
  }
  const slotKey = slot => prefix + integer(slot, 1, 5);
  const load = slot => readPair(window.localStorage, slotKey(slot)).view;
  async function write(base, revision, change) {
    const commit = () => {
      const storage = window.localStorage;
      const { current, previous } = readPair(storage, base);
      valid((current?.data.revision ?? 0) === revision, "Career changed. Reload this slot.");
      const next = change(current?.data, previous?.data);
      const raw = JSON.stringify({ version: 1, slot: base, revision: integer(revision + 1, 1),
        profile: next.profile, events: next.events });
      const data = JSON.parse(raw);
      replay(data);
      const target = base + (current?.key === base + ".a" ? ".b" : ".a");
      storage.setItem(target, raw);
      valid(storage.getItem(target) === raw, "Career write could not be verified");
      return readPair(storage, base).view;
    };
    return window.navigator?.locks ? window.navigator.locks.request(base, commit) : commit();
  }
  function create(slot, profile) {
    const initial = start(profile);
    const { name, position, team, attributes, xpPerLevel } = initial;
    return write(slotKey(slot), 0, () => ({
      profile: { name, position, team, attributes, xpPerLevel }, events: []
    }));
  }
  function apply(slot, revision, event) {
    integer(revision, 1);
    const entry = structuredClone(event);
    return write(slotKey(slot), revision, current => ({
      profile: current.profile, events: [...current.events, entry]
    }));
  }
  function undo(slot, revision) {
    integer(revision, 1);
    return write(slotKey(slot), revision, (_, previous) => {
      valid(previous, "No previous revision");
      return previous;
    });
  }

  // Only read known, non-personal summary fields. Never import roster blobs or options.
  function inspectGame(slot) {
    integer(slot, 1, 5);
    const file = "savedata" + (slot === 1 ? "" : slot) + ".ini";
    const text = window.localStorage.getItem("RetroBowl.0." + file);
    if (text === null) return null;
    const summary = {};
    let inSave = false;
    for (const line of text.split(/\r\n?|\n/)) {
      const trimmed = line.trim();
      if (trimmed.startsWith("[")) inSave = trimmed === "[savegame]";
      if (!inSave) continue;
      const match = /^(year|week|stage|myteam_id|matchcount|roster)\s*=\s*(["']?)(\d+)(?:\.0+)?\2$/.exec(trimmed);
      if (match) summary[match[1]] = integer(Number(match[3]));
    }
    valid(summary.year !== undefined && summary.week !== undefined, "Unknown game save format");
    return summary;
  }
  window.TuffCareer = Object.freeze({ load, create, apply, undo, inspectGame });

  // Opt-in persistence check. Its temporary keys cannot match any numbered career slot.
  if (window.location?.hash === "#career-check") {
    const base = prefix + "probe.v1";
    const panel = document.createElement("aside");
    panel.style.cssText = "position:fixed;bottom:16px;left:4%;max-width:84%;z-index:2147483646;" +
      "font:16px/1.5 system-ui;background:#091831;color:#fff;border:2px solid #ffd35c;padding:14px";
    const status = document.createElement("span");
    const run = document.createElement("button");
    run.textContent = "Run isolated save test";
    run.style.cssText = "padding:10px;background:#ffd35c;color:#091831;border:0;font:bold 15px system-ui";
    panel.append(status, run);
    document.body.append(panel);
    function report(message) {
      status.textContent = message;
      run.hidden = true;
    }
    try {
      const pair = readPair(window.localStorage, base);
      if (pair.current) {
        const player = pair.view.player;
        valid(player.name === "Test" && player.stats.passYards === 217 && player.xp === 125
          && player.level === 2 && pair.previous?.player.stats.games === 0, "Test data incomplete");
        report("PASS · Restored 217 passing yards, 125 XP, level 2 and the previous revision.");
        for (const copy of [pair.current, pair.previous]) window.localStorage.removeItem(copy.key);
      } else {
        run.onclick = async () => {
          run.disabled = true;
          try {
            await write(base, 0, () => ({ profile: { name: "Test", team: "Demo", position: "QB" }, events: [] }));
            await write(base, 1, current => ({ profile: current.profile,
              events: [{ type: "game", id: "sample", stats: { passYards: 217 }, xp: 125 }] }));
            report("Test saved. Reload or reopen this URL to check recovery.");
          } catch (error) { report("Save test failed. " + error.message); }
        };
      }
    } catch (error) { report("Read test failed. " + error.message); }
  }
})();
