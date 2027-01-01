(() => {
  const font = document.createElement("link");
  font.rel = "stylesheet";
  font.href = "https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap";
  document.head.append(font);

  const root = document.body.appendChild(document.createElement("div"))
    .attachShadow({ mode: "open" });

  root.innerHTML = `
    <style>
      :host {
        all: initial;
        position: fixed;
        inset: 0;
        z-index: 2147483647;
        pointer-events: none;
      }

      button, section, textarea {
        background: #091831;
        color: #ffd35c;
        border: 3px solid #ffd35c;
        border-radius: 0;
        box-sizing: border-box;
      }

      button {
        font: 11px/1.5 "Press Start 2P", monospace;
        padding: 10px;
        cursor: pointer;
        appearance: none;
      }

      #mods {
        position: absolute;
        top: 12px;
        right: 12px;
        pointer-events: auto;
      }

      #overlay {
        position: absolute;
        inset: 0;
        background: #0008;
        pointer-events: auto;
      }

      #overlay:not([hidden]) {
        display: flex;
        align-items: center;
        justify-content: center;
      }

      section {
        width: min(400px, 94vw);
        max-height: calc(100% - 116px);
        overflow: auto;
        padding: 12px;
      }

      nav {
        display: flex;
        gap: 6px;
      }

      nav button {
        flex: 1;
        font-size: clamp(8px, 2.5vw, 11px);
      }

      [aria-pressed="true"] {
        background: #ffd35c;
        color: #091831;
      }

      footer {
        margin-top: 80px;
      }

      footer button {
        font-size: 9px;
      }

      textarea {
        width: 100%;
        margin-top: 10px;
        padding: 6px;
        font: 14px monospace;
        resize: none;
      }
    </style>

    <div id="overlay" hidden>
      <section role="dialog" aria-label="Mods">
        <nav>
          <button aria-pressed="true">CAREER MODE</button>
          <button aria-pressed="false">COACH MODE</button>
        </nav>

        <footer>
          <button>SHOW SAVE KEYS</button>
          <textarea hidden readonly rows="5"></textarea>
        </footer>
      </section>
    </div>

    <button id="mods" aria-expanded="false">MODS</button>
  `;

  const overlay = root.querySelector("#overlay");
  const mods = root.querySelector("#mods");

  mods.onclick = () => {
    overlay.hidden = !overlay.hidden;
    mods.setAttribute("aria-expanded", String(!overlay.hidden));
  };

  const tabs = root.querySelectorAll("nav button");

  tabs.forEach(tab => {
    tab.onclick = () => {
      tabs.forEach(item => {
        item.setAttribute("aria-pressed", String(item === tab));
      });
    };
  });

  const box = root.querySelector("textarea");

  root.querySelector("footer button").onclick = () => {
    box.hidden = false;

    try {
      const keys = [];

      for (let i = 0; i < localStorage.length; i++) {
        keys.push(localStorage.key(i));
      }

      box.value = keys.join("\n");
    } catch {
      box.value = "Storage unavailable";
    }

    box.select();
  };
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
