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
