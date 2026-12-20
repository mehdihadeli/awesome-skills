/* Sample content and render helpers for the skill detail mockups. Needs shared.js (global AS). Pick a skill with ?skill=slug. */
(function () {
  var A = AS;
  var LANG = { rea: "Python", "mattpocock-skills": "Markdown", superpowers: "Shell", "everything-claude-code": "JavaScript", ponytail: "Markdown", "anthropics-skills": "Python", orca: "TypeScript", "ui-ux-pro-max-skill": "Python", caveman: "Python", "vercel-labs-skills": "TypeScript", "dotnet-skills": "C#", openui: "TypeScript", "pr-agent": "Python", claudecodeui: "JavaScript", ccstatusline: "TypeScript" };
  var LICENSE = { "anthropics-skills": "Apache-2.0", "pr-agent": "AGPL-3.0", "dotnet-skills": "MIT", "microsoft-learn-mcp": "CC-BY-4.0" };

  var ICON = {
    gh: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>',
    fork: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="6" cy="5" r="2"/><circle cx="18" cy="5" r="2"/><circle cx="12" cy="19" r="2"/><path d="M6 7v2a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V7M12 12v5"/></svg>',
  };

  // Mirrors the `setup:` front matter in skills/<category>/<slug>.md for four fixtures. Other skills use the generic fallback.
  var SETUP = {
    superpowers: {
      docs: "https://github.com/obra/superpowers",
      methods: [
        { label: "Claude Code plugin", kind: "plugin", note: "Install per agent. Once installed, the skills trigger on their own. The author's marketplace also works, with /plugin marketplace add obra/superpowers-marketplace and /plugin install superpowers@superpowers-marketplace.", steps: [{ run: "/plugin install superpowers@claude-plugins-official" }] },
        { label: "Codex", kind: "plugin", steps: [{ run: "/plugins", note: "Search for superpowers and install it." }] },
        { label: "Cursor", kind: "plugin", steps: [{ run: "/add-plugin superpowers" }] },
        { label: "Gemini CLI", kind: "plugin", steps: [{ run: "gemini extensions install https://github.com/obra/superpowers" }] },
        { label: "Copilot CLI", kind: "plugin", steps: [{ run: "copilot plugin marketplace add obra/superpowers-marketplace" }, { run: "copilot plugin install superpowers@superpowers-marketplace" }] },
      ],
    },
    caveman: {
      requires: "Node.js 22.13 or newer for the full CLI",
      docs: "https://github.com/JuliusBrussee/caveman",
      methods: [
        { label: "Skills CLI", kind: "skills-cli", note: "Skill only. Turn it on with /caveman ($caveman in Codex) and say stop caveman to end it.", steps: [{ run: "npx skills add JuliusBrussee/caveman -g", note: "Remove later with npx skills remove JuliusBrussee/caveman -g." }] },
        { label: "Full CLI", kind: "package", note: "The full runtime sends telemetry by default. Turn it off with caveman telemetry off or DO_NOT_TRACK=1.", steps: [{ run: "npx @caveman-ai/cli@latest" }] },
        { label: "Claude Code plugin", kind: "plugin", steps: [{ run: "claude plugin marketplace add JuliusBrussee/caveman" }, { run: "claude plugin install caveman@caveman" }] },
        { label: "Gemini CLI extension", kind: "plugin", steps: [{ run: "gemini extensions install https://github.com/JuliusBrussee/caveman" }] },
      ],
    },
    "microsoft-learn-mcp": {
      docs: "https://github.com/MicrosoftDocs/mcp",
      methods: [
        { label: "Claude Code plugin", kind: "plugin", steps: [{ run: "/plugin install microsoft-docs@claude-plugins-official" }] },
        { label: "Copilot CLI plugin", kind: "plugin", steps: [{ run: "/plugin install microsoftdocs/mcp" }] },
        { label: "Remote MCP server", kind: "mcp", note: "Remote server with no sign-in. In VS Code you can also search @mcp learn in the Extensions view. Visual Studio has it built in.", steps: [{ run: '{\n  "servers": {\n    "microsoft-learn": {\n      "type": "http",\n      "url": "https://learn.microsoft.com/api/mcp"\n    }\n  }\n}', note: "Add to .vscode/mcp.json or your client's MCP config." }, { run: 'codex mcp add "microsoft-learn" --url "https://learn.microsoft.com/api/mcp"', note: "Codex." }] },
        { label: "Skills only", kind: "manual", note: "Copy microsoft-docs, microsoft-code-reference and microsoft-skill-creator from the repository's skills folder into this folder.", steps: [{ run: ".github/skills/" }] },
      ],
    },
    ccstatusline: {
      requires: "Node.js or Bun, and Claude Code",
      docs: "https://github.com/sirmalloc/ccstatusline",
      methods: [
        { label: "Setup TUI", kind: "package", note: "Choose Pinned global install to keep a fixed version. The TUI writes the statusLine command into Claude Code settings. With Bun use bunx -y ccstatusline@latest.", steps: [{ run: "npx -y ccstatusline@latest" }] },
        { label: "Edit settings.json", kind: "manual", note: "refreshInterval needs Claude Code 2.1.97 or newer. ccstatusline keeps its own settings in ~/.config/ccstatusline/settings.json.", steps: [{ run: '{\n  "statusLine": {\n    "type": "command",\n    "command": "npx -y ccstatusline@latest",\n    "padding": 0,\n    "refreshInterval": 10\n  }\n}', note: "Add to Claude Code's settings.json." }] },
      ],
    },
  };

  function setupNotice(setup) {
    var kinds = setup.methods.map(function (m) { return m.kind; });
    if (kinds.indexOf("skills-cli") !== -1) return "";
    return kinds.indexOf("plugin") !== -1 ? "The project's docs don't use the Skills CLI. Use the plugin route for your agent." : "The project's docs document no Skills CLI or plugin install. Use the steps below.";
  }

  function get() {
    var slug = new URLSearchParams(location.search).get("skill") || "superpowers";
    var s = A.skills.filter(function (x) { return x.slug === slug; })[0] || A.skills[2];
    var i = A.popular.indexOf(s);
    var setup = SETUP[s.slug] || null;
    var head = setup && setup.methods.filter(function (m) { return m.kind !== "ci" && m.kind !== "manual"; })[0];
    return Object.assign({}, s, {
      setup: setup,
      heroLabel: head ? (head.kind === "skills-cli" ? "Install with the Skills CLI" : "Install: " + head.label) : "Install with the Skills CLI",
      rank: i + 1,
      forks: Math.round(s.stars * 0.085),
      language: LANG[s.slug] || "Markdown",
      license: LICENSE[s.slug] || "MIT",
      pushed: "2026-12-14",
      url: "https://github.com/" + s.repo,
      install: head ? head.steps[0].run : "npx skills add " + s.repo,
      clone: "git clone https://github.com/" + s.repo + ".git",
      zip: "https://github.com/" + s.repo + "/archive/refs/heads/main.zip",
      homepage: s.slug === "microsoft-learn-mcp" || s.slug === "vercel-labs-skills" || s.slug === "openui" ? "https://example.com" : null,
      isNew: s.days <= 7,
    });
  }

  function longDate(d) {
    return new Date(d + "T00:00:00Z").toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
  }

  function crumbs(s) {
    var c = A.cat(s);
    return '<nav class="crumbs" aria-label="Breadcrumb"><a href="#">Skills</a><span aria-hidden="true">/</span><a class="cat" href="#" style="' + A.hv(c) + '"><i class="cat-dot"></i>' + A.esc(c.name) + '</a><span aria-hidden="true">/</span><span aria-current="page">' + A.esc(s.name) + "</span></nav>";
  }
  function byline(s) {
    return '<p class="byline">' + A.avatar(s) + '<a href="#">' + A.esc(s.owner) + "</a>" +
      (s.featured ? '<span class="badge">Featured</span>' : "") + (s.isNew ? '<span class="badge">New</span>' : "") + "</p>";
  }
  function actions(s) {
    return '<div class="actions"><a class="btn btn-primary" href="' + A.esc(s.url) + '">' + ICON.gh + "View on GitHub</a>" +
      (s.homepage ? '<a class="btn" href="' + A.esc(s.homepage) + '">Homepage</a>' : "") + "</div>";
  }
  function tags(s) {
    return '<ul class="tags" aria-label="Tags">' + s.tags.map(function (t) { return "<li>" + A.esc(t) + "</li>"; }).join("") + "</ul>";
  }
  function stats(s) {
    return '<dl class="stat-row nums">' +
      '<div class="stat"><dt>' + A.star + 'GitHub stars</dt><dd>' + s.stars.toLocaleString("en-US") + "</dd></div>" +
      '<div class="stat"><dt>Stars this week</dt><dd>+' + s.weekly.toLocaleString("en-US") + "</dd></div>" +
      '<div class="stat"><dt>' + ICON.fork + 'Forks</dt><dd>' + s.forks.toLocaleString("en-US") + "</dd></div>" +
      '<div class="stat"><dt>Language</dt><dd>' + A.esc(s.language) + "</dd></div></dl>";
  }

  function cmd(text, plain) {
    plain = plain || /^[\/{."]/.test(text);
    return '<div class="cmd"><code' + (plain ? ' class="plain"' : "") + ' tabindex="0">' + A.esc(text) + '</code><button class="copy" type="button" data-copy="' + A.esc(text) + '">' + ICON.copy + '<span class="copy-label">Copy</span></button></div>';
  }
  function install(s, heading) {
    var m = [
      ["Skills CLI", s.install, false, "Needs Node.js. Installs into your agent's skills folder."],
      ["git", s.clone, false, "Clone it, then copy the skill folders you want."],
      ["zip", s.zip, true, "Download the archive and unpack it by hand."],
    ];
    return '<div class="install" data-install>' + (heading === false ? "" : '<div class="install-head"><h2>Install</h2></div>') +
      '<div class="tabs" role="tablist" aria-label="Install method">' + m.map(function (x) { return '<button class="tab" role="tab" type="button">' + x[0] + "</button>"; }).join("") + "</div>" +
      m.map(function (x) { return '<div role="tabpanel">' + cmd(x[1], x[2]) + '<p class="note">' + x[3] + "</p></div>"; }).join("") + "</div>";
  }

  function methods(s) {
    if (s.setup) {
      var notice = setupNotice(s.setup);
      return '<div class="prose" style="max-width:none">' +
        (notice ? '<p class="muted" style="max-width:44rem;margin-block-end:.5rem">' + A.esc(notice) + "</p>" : "") +
        (s.setup.requires ? '<p style="max-width:44rem"><strong>Needs:</strong> ' + A.esc(s.setup.requires) + "</p>" : "") +
        s.setup.methods.map(function (m) {
          return '<div style="max-width:44rem"><h4 style="margin-block:1.75rem .6rem">' + A.esc(m.label) + "</h4>" +
            m.steps.map(function (st) { return cmd(st.run, false) + (st.note ? '<p class="muted" style="margin-block:.4rem .9rem;font-size:.9rem">' + A.esc(st.note) + "</p>" : '<div style="height:.5rem"></div>'); }).join("") +
            (m.note ? '<p class="muted" style="margin-block-start:.25rem;font-size:.9rem">' + A.esc(m.note) + "</p>" : "") + "</div>";
        }).join("") +
        (s.setup.docs ? '<p style="margin-block-start:2rem"><a href="' + A.esc(s.setup.docs) + '">Full setup docs</a></p>' : "") + "</div>";
    }
    return '<div class="prose" style="max-width:none">' + [
      ["Skills CLI", s.install, false, "Needs Node.js. Installs into your agent's skills folder."],
      ["Clone with git", s.clone, false, "Clone it, then copy the skill folders you want."],
      ["Download a zip", s.zip, true, "Download the archive and unpack it by hand."],
    ].map(function (x) { return '<div style="max-width:44rem"><h4 style="margin-block:1.5rem .6rem">' + x[0] + "</h4>" + cmd(x[1], x[2]) + '<p class="muted" style="margin-block-start:.5rem;font-size:.9rem">' + x[3] + "</p></div>"; }).join("") + "</div>";
  }

  function overview(s) {
    var n = A.esc(s.name);
    return '<div class="prose">' +
      "<p>" + A.esc(s.summary) + "</p>" +
      "<h3>Why it is listed</h3><p>This entry is one Markdown file in the repository. Its front matter holds the fields on this page, and the text you are reading is the body of that file.</p>" +
      "<h3>Good for</h3><ul>" + s.tags.map(function (t) { return "<li>Work that involves <code>" + A.esc(t) + "</code></li>"; }).join("") + "<li>Agents that follow the open Agent Skills format</li></ul>" +
      "<blockquote>Sample text for the mockup. The real page renders each skill's own Markdown.</blockquote></div>";
  }
  function readme(s) {
    var n = A.esc(s.name);
    return '<div class="prose"><h3 style="margin-block-start:0">' + n + "</h3>" +
      "<p>" + A.esc(s.summary) + "</p>" +
      "<h4>Install</h4><pre><code>" + A.esc(s.install) + "</code></pre>" +
      "<h4>What is included</h4>" +
      '<div class="tbl"><table><thead><tr><th>Folder</th><th>Purpose</th></tr></thead><tbody><tr><td><code>skills/</code></td><td>The skills themselves</td></tr><tr><td><code>docs/</code></td><td>Guides and examples</td></tr><tr><td><code>scripts/</code></td><td>Helpers the skills call</td></tr></tbody></table></div>' +
      "<h4>License</h4><p>Released under the " + A.esc(s.license) + " license. See the <a href=\"#\">LICENSE</a> file.</p></div>";
  }
  function readmeBlock(s) {
    return '<div class="readme-box" tabindex="0" role="region" aria-label="README">' + readme(s) + "</div>" +
      '<p class="src-note">Shown as published in <a href="' + A.esc(s.url) + '">' + A.esc(s.repo) + "</a>.</p>";
  }

  function facts(s) {
    var rows = [["Category", A.cat(s).name], ["License", s.license], ["Last push", longDate(s.pushed)], ["Listed", longDate(s.added)], ["Repository", s.repo]];
    return '<dl class="facts">' + rows.map(function (r) { return "<div><dt>" + r[0] + "</dt><dd>" + A.esc(r[1]) + "</dd></div>"; }).join("") + "</dl>";
  }
  function rank(s) {
    var i = s.rank - 1;
    var start = Math.max(0, Math.min(i - 2, A.popular.length - 5));
    var max = A.popular[0].stars;
    return '<ol class="rankbox">' + A.popular.slice(start, start + 5).map(function (x, j) {
      var cur = x.slug === s.slug;
      return "<li" + (cur ? " aria-current=true" : "") + '><span class="n">' + (start + j + 1) + '</span><span class="nm">' + A.esc(x.name) + '</span><span class="nums">' + A.fmt(x.stars) + '</span><span class="bar" aria-hidden="true"><i style="width:' + Math.max(3, Math.round((x.stars / max) * 100)) + '%"></i></span></li>';
    }).join("") + "</ol>";
  }
  function related(s) {
    var same = A.popular.filter(function (x) { return x.cat === s.cat && x.slug !== s.slug; });
    var rest = A.popular.filter(function (x) { return x.cat !== s.cat && x.slug !== s.slug; });
    return same.concat(rest).slice(0, 4).map(function (x) { return "<li>" + A.card(x) + "</li>"; }).join("");
  }

  function wire(root) {
    root = root || document;
    [].forEach.call(root.querySelectorAll("[data-install]"), function (el) { A.tabs(el); });
    [].forEach.call(root.querySelectorAll("[data-pick]"), function (el) {
      el.innerHTML = '<label class="mock-pick">Skill <select>' + A.skills.map(function (x) { return '<option value="' + x.slug + '">' + A.esc(x.name) + "</option>"; }).join("") + "</select></label>";
      var sel = el.querySelector("select");
      sel.value = get().slug;
      sel.addEventListener("change", function () {
        var u = new URL(location.href);
        u.searchParams.set("skill", sel.value);
        location.href = u.href;
      });
    });
  }

  var live;
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-copy]");
    if (!b) return;
    var text = b.getAttribute("data-copy");
    function done() {
      var label = b.querySelector(".copy-label");
      var orig = label.textContent === "Copied" ? label.getAttribute("data-orig") : label.textContent;
      label.setAttribute("data-orig", orig);
      b.setAttribute("data-done", "");
      label.textContent = "Copied";
      if (!live) {
        live = document.createElement("p");
        live.className = "sr-only";
        live.setAttribute("role", "status");
        document.body.appendChild(live);
      }
      live.textContent = "Copied to clipboard";
      setTimeout(function () { b.removeAttribute("data-done"); label.textContent = orig; live.textContent = ""; }, 2000);
    }
    function fallback() {
      var t = document.createElement("textarea");
      t.value = text;
      t.style.position = "fixed";
      t.style.opacity = "0";
      document.body.appendChild(t);
      t.select();
      try { document.execCommand("copy"); } catch (x) {}
      t.remove();
      done();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fallback);
    else fallback();
  });

  window.DS = { get: get, crumbs: crumbs, byline: byline, actions: actions, tags: tags, stats: stats, install: install, methods: methods, cmd: cmd, overview: overview, readme: readme, readmeBlock: readmeBlock, facts: facts, rank: rank, related: related, wire: wire, longDate: longDate, ICON: ICON };
})();
