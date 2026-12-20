/* Shared sample data and helpers for the home page mockups. Star counts come from data/github.json; weekly gains are sample values. */
(function () {
  var root = document.documentElement;
  var saved = null;
  try {
    saved = localStorage.getItem("theme");
  } catch (e) {}
  root.classList.toggle("dark", saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches);
  if (self !== top) root.classList.add("embedded");

  var G = {
    collections:
      '<rect x="3" y="4" width="5" height="16" rx="1"/><rect x="10" y="4" width="5" height="16" rx="1"/><path d="m17 5 4 1-3.5 14-4-1z"/>',
    workflows: '<circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="12" r="2"/><path d="M6 7v10M8 12h8"/>',
    design:
      '<path d="M12 3a9 9 0 0 0 0 18c1.2 0 1.8-.8 1.8-1.7 0-1.3-1-1.6-1-2.5 0-.9.8-1.6 1.8-1.6H18a3 3 0 0 0 3-3C21 6.5 17 3 12 3Z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7.5" r="1"/><circle cx="15" cy="7.5" r="1"/>',
    quality: '<path d="M12 3 4 6v6c0 4.5 3.4 7.8 8 9 4.6-1.2 8-4.5 8-9V6z"/><path d="m8.5 12 2.5 2.5L16 10"/>',
    languages: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
    tooling: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3M13 15h4"/>',
    efficiency: '<path d="M4 15a8 8 0 1 1 16 0"/><path d="m12 15 4-4"/>',
    research: '<path d="M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2zM22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7z"/>',
    "web-development": '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    "backend-apis": '<rect x="3" y="4" width="18" height="7" rx="1.5"/><rect x="3" y="13" width="18" height="7" rx="1.5"/><path d="M7 8h.01M7 17h.01"/>',
    devops: '<path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1 0-2.9s-2.1-.7-3 0zM12 15l-3-3a22 22 0 0 1 2-3.9A12 12 0 0 1 21 3c0 4-1.2 7.3-3.9 9.9L12 15z"/>',
    "code-quality": '<path d="M9 3h6M10 3v6L4.5 18.5A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-2.5L14 9V3"/><path d="M7 15h10"/>',
    "ai-ml": '<circle cx="12" cy="12" r="9"/><path d="M9 9h.01M15 9h.01M9 15c1.5 1.5 4.5 1.5 6 0"/>',
    "data-science": '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    "content-marketing": '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    "seo-growth": '<path d="m3 17 6-6 4 4 8-8M14 7h7v7"/>',
    "design-ui-ux": '<path d="M12 3a9 9 0 0 0 0 18c1.2 0 1.8-.8 1.8-1.7 0-1.3-1-1.6-1-2.5 0-.9.8-1.6 1.8-1.6H18a3 3 0 0 0 3-3C21 6.5 17 3 12 3Z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7.5" r="1"/><circle cx="15" cy="7.5" r="1"/>',
    productivity: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    "document-creation": '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h8"/>',
    security: '<path d="M12 3 4 6v6c0 4.5 3.4 7.8 8 9 4.6-1.2 8-4.5 8-9V6z"/>',
    database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    mobile: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
    "agent-architecture": '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="8" y="14" width="7" height="7" rx="1"/>',
    "official-partners": '<circle cx="12" cy="12" r="9"/><path d="m8.5 12 2.5 2.5L16 10"/>',
  };

  // ct, cl, cd: chroma for the tint, the light-theme glyph and the dark-theme glyph.
  // Each is 80% of the most chroma that hue can show in sRGB at that lightness (capped), so no hue is clipped.
  var CATS = [
    { id: "web-development", name: "Web Development", desc: "Frontend apps, components and web tooling", hue: 250, ct: 0.13, cl: 0.12, cd: 0.12 },
    { id: "backend-apis", name: "Backend & APIs", desc: "Services, endpoints and API integrations", hue: 165, ct: 0.11, cl: 0.085, cd: 0.13 },
    { id: "devops", name: "DevOps & Infrastructure", desc: "Pipelines, deploys and cloud setup", hue: 85, ct: 0.13, cl: 0.12, cd: 0.13 },
    { id: "code-quality", name: "Code Quality & Testing", desc: "Tests, debugging and code review", hue: 20, ct: 0.17, cl: 0.16, cd: 0.091 },
    { id: "ai-ml", name: "AI/ML Development", desc: "Models, training and generative AI work", hue: 300, ct: 0.15, cl: 0.14, cd: 0.12 },
    { id: "data-science", name: "Data Science", desc: "Analysis, charts and scientific computing", hue: 200, ct: 0.09, cl: 0.067, cd: 0.109 },
    { id: "content-marketing", name: "Content & Marketing", desc: "Copy, content plans and campaigns", hue: 60, ct: 0.14, cl: 0.13, cd: 0.1 },
    { id: "seo-growth", name: "SEO & Growth", desc: "Search visibility and growth experiments", hue: 145, ct: 0.13, cl: 0.11, cd: 0.13 },
    { id: "design-ui-ux", name: "Design & UI/UX", desc: "Interface design, layout and accessibility", hue: 320, ct: 0.17, cl: 0.17, cd: 0.13 },
    { id: "productivity", name: "Productivity", desc: "Planning, shortcuts and everyday workflows", hue: 355, ct: 0.17, cl: 0.163, cd: 0.102 },
    { id: "document-creation", name: "Document Creation", desc: "Docs, PDFs and office-style files", hue: 235, ct: 0.11, cl: 0.085, cd: 0.094 },
    { id: "security", name: "Security", desc: "Audits, scanning and risk checks", hue: 25, ct: 0.16, cl: 0.15, cd: 0.1 },
    { id: "database", name: "Database", desc: "Schemas, queries and migrations", hue: 215, ct: 0.12, cl: 0.1, cd: 0.12 },
    { id: "mobile", name: "Mobile Development", desc: "Native and cross-platform app work", hue: 275, ct: 0.13, cl: 0.12, cd: 0.13 },
    { id: "agent-architecture", name: "Agent Architecture", desc: "Multi-agent setups and tool servers", hue: 50, ct: 0.139, cl: 0.105, cd: 0.1 },
    { id: "official-partners", name: "Official Partners", desc: "Skills published by platform teams", hue: 125, ct: 0.131, cl: 0.099, cd: 0.13 },
  ];
  function hv(c) {
    return "--hue:" + c.hue + ";--ct:" + c.ct + ";--cl:" + c.cl + ";--cd:" + c.cd;
  }

  // [slug, name, repo, category, stars, weekly gain (sample), added, featured, summary, tags]
  var RAW = [
    ["rea", "Rea", "morluto/rea", "security", 498915, 8200, "2026-12-02", 0, "Reverse engineer anything, from app behavior down to native binaries, and reimagine it.", ["reverse-engineering", "binaries"]],
    ["mattpocock-skills", "Matt Pocock's skills", "mattpocock/skills", "productivity", 346730, 5400, "2026-08-21", 0, "The skills Matt Pocock uses every day, shared straight from his .agents directory.", ["typescript", "daily-driver"]],
    ["superpowers", "Superpowers", "obra/superpowers", "productivity", 337562, 4100, "2026-06-18", 1, "A skills framework and software development method that has your agent brainstorm, plan, test first and review.", ["planning", "tdd", "review"]],
    ["everything-claude-code", "Everything Claude Code", "affaan-m/everything-claude-code", "agent-architecture", 322632, 2800, "2026-08-05", 0, "An agent harness optimization system with skills, instincts, memory, security and research-first development.", ["memory", "security"]],
    ["ponytail", "Ponytail", "DietrichGebert/ponytail", "code-quality", 212762, 3900, "2026-09-30", 0, "Makes your agent think like the laziest senior developer in the room, because the best code is the code you never wrote.", ["simplicity", "refactoring"]],
    ["anthropics-skills", "Anthropic skills", "anthropics/skills", "document-creation", 207902, 1900, "2026-06-02", 1, "Anthropic's public repository of Agent Skills, with reference skills for documents, spreadsheets and writing your own skills.", ["official", "documents"]],
    ["orca", "Orca", "stablyai/orca", "agent-architecture", 181517, 2500, "2026-11-08", 0, "Run a fleet of coding agents on your own subscriptions, on desktop, mobile and remote runtimes.", ["orchestration", "remote"]],
    ["ui-ux-pro-max-skill", "UI UX Pro Max", "nextlevelbuilder/ui-ux-pro-max-skill", "design-ui-ux", 163532, 1700, "2026-07-09", 1, "Design intelligence for your agent. It proposes a full design system, with style, palette, type and checks, for the product you describe.", ["design-system", "palette"]],
    ["caveman", "Caveman", "JuliusBrussee/caveman", "productivity", 126659, 3300, "2026-10-14", 1, "Why use many token when few token do trick. A skill and local proxy that shortens answers and tool output while keeping the original recoverable.", ["tokens", "proxy"]],
    ["vercel-labs-skills", "Skills CLI", "vercel-labs/skills", "productivity", 43619, 650, "2026-07-22", 0, "The package manager for agent skills. Find, install and update skills from GitHub with npx skills.", ["cli", "install"]],
    ["voltagent-claude-code-skills", "Claude Code skills", "VoltAgent/claude-code-skills", "agent-architecture", 38076, 1400, "2026-12-13", 0, "A curated collection of more than a thousand agent skills from official developer teams and the community.", ["curated", "official"]],
    ["vercel-agent-skills", "Vercel agent skills", "vercel-labs/agent-skills", "web-development", 35917, 420, "2026-10-27", 0, "Skills from Vercel Labs for building and reviewing React, Next.js and web interfaces.", ["react", "nextjs"]],
    ["openui", "OpenUI", "thesysdev/openui", "design-ui-ux", 23545, 900, "2026-12-11", 0, "An open standard for generative UI, so agents can return interface components instead of walls of text.", ["generative-ui", "components"]],
    ["stitch-skills", "Stitch skills", "google-labs-code/stitch-skills", "design-ui-ux", 18038, 700, "2026-12-12", 0, "Agent Skills built to work with the Stitch MCP server, following the open Agent Skills standard.", ["mcp", "google"]],
    ["pr-agent", "PR Agent", "The-PR-Agent/pr-agent", "code-quality", 17053, 300, "2026-11-03", 0, "The original open-source pull request reviewer. It describes, reviews and suggests improvements on your PRs.", ["pull-requests", "review"]],
    ["claudecodeui", "CloudCLI", "siteboon/claudecodeui", "agent-architecture", 15009, 260, "2026-09-12", 0, "A web interface for Claude Code, OpenCode, Cursor CLI and Codex sessions, so you can manage projects from a phone or browser.", ["web-ui", "mobile"]],
    ["ccstatusline", "ccstatusline", "sirmalloc/ccstatusline", "productivity", 13785, 240, "2026-12-10", 0, "A customizable status line for the Claude Code CLI, with Powerline support and themes.", ["statusline", "themes"]],
    ["dotnet-skills", ".NET skills", "dotnet/skills", "backend-apis", 6560, 180, "2026-11-19", 0, "Skills from the .NET team for C# and .NET work, from refactoring and breaking-change checks to MSBuild diagnosis.", ["dotnet", "csharp"]],
    ["microsoft-learn-mcp", "Microsoft Learn MCP", "MicrosoftDocs/mcp", "official-partners", 2045, 60, "2026-11-26", 0, "Official Microsoft documentation for your agent, with search, code samples and page fetch, plus skills that use them.", ["docs", "mcp"]],
  ];

  var TODAY = Date.parse("2026-12-15");
  var catById = {};
  CATS.forEach(function (c) {
    catById[c.id] = c;
    c.count = 0;
  });
  var SKILLS = RAW.map(function (r) {
    var s = {
      slug: r[0], name: r[1], repo: r[2], owner: r[2].split("/")[0], cat: r[3], stars: r[4], weekly: r[5],
      added: r[6], featured: !!r[7], summary: r[8], tags: r[9],
    };
    s.days = Math.round((TODAY - Date.parse(s.added)) / 864e5);
    catById[s.cat].count++;
    return s;
  });

  function by(key) {
    return SKILLS.slice().sort(function (a, b) {
      return b[key] - a[key];
    });
  }
  var popular = by("stars");
  var trending = by("weekly");
  var latest = SKILLS.slice().sort(function (a, b) {
    return a.days - b.days;
  });
  var fresh = latest.filter(function (s) {
    return s.days <= 7;
  });
  var featured = popular.filter(function (s) {
    return s.featured;
  });
  var totalStars = SKILLS.reduce(function (n, s) {
    return n + s.stars;
  }, 0);

  function fmt(n) {
    return n >= 1e6 ? (n / 1e6).toFixed(1) + "M" : n >= 1e3 ? (n / 1e3).toFixed(n >= 1e5 ? 0 : 1) + "k" : String(n);
  }
  function ago(d) {
    return d === 0 ? "today" : d === 1 ? "yesterday" : d + " days ago";
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function icon(id, cls) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' + (cls ? ' class="' + cls + '"' : "") + ">" + (G[id] || "") + "</svg>";
  }
  var STAR = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2.5 2.9 6.2 6.6.8-4.9 4.6 1.3 6.6-5.9-3.3-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z"/></svg>';
  var SEARCH = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';
  var ARROW = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  function avatar(s) {
    return '<span class="avatar"><b>' + esc(s.owner[0].toUpperCase()) + '</b><img src="https://github.com/' + esc(s.owner) + '.png?size=56" alt="" loading="lazy" onerror="this.remove()"></span>';
  }
  function cat(s) {
    return catById[s.cat];
  }

  function card(s, o) {
    o = o || {};
    var c = cat(s);
    return (
      '<article class="card" style="' + hv(c) + '">' +
      '<div class="card-top">' + avatar(s) + '<p class="card-owner">' + esc(s.owner) + "</p>" +
      (o.rank ? '<span class="rank"><span class="sr-only">Rank </span>' + o.rank + "</span>" : "") +
      (o.badge ? '<span class="badge">' + esc(o.badge) + "</span>" : "") +
      "</div>" +
      '<div class="card-body"><h3 class="card-name"><a href="#">' + esc(s.name) + "</a></h3>" +
      '<p class="card-sum">' + esc(s.summary) + "</p>" +
      '<ul class="tags" aria-label="Tags">' + s.tags.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></div>" +
      '<div class="card-foot"><p class="stars nums">' + STAR + fmt(s.stars) +
      (o.delta ? ' <span class="delta">+' + fmt(s.weekly) + " this week</span>" : "") +
      (o.date ? ' <span class="muted" style="font-weight:400">' + ago(s.days) + "</span>" : "") +
      '</p><p class="card-cat"><i class="cat-dot"></i>' + esc(c.name) + "</p></div></article>"
    );
  }

  function wordmark() {
    return '<a class="wordmark" href="index.html"><span class="wordmark-mark"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 2.2 5.3L20 9l-4.3 3.7L17 18.5 12 15.6 7 18.5l1.3-5.8L4 9l5.8-.7z"/></svg></span>awesome-skills</a>';
  }

  var PAGES = [
    ["index.html", "All options"],
    ["home-a-explorer.html", "A Explorer"],
  ];
  var DETAIL_PAGES = [
    ["index.html", "All options"],
    ["detail-1-install-first.html", "1 Install first"],
  ];
  var MARKET_PAGES = [
    ["index.html", "All mockups"],
    ["options.html", "Compare 3 options"],
    ["opt1-list.html", "1 Cards list"],
    ["opt1-detail.html", "1 Page"],
    ["opt3-list.html", "3 Shelves"],
    ["opt3-detail.html", "3 Page"],
  ];

  function mount() {
    document.querySelectorAll("[data-mount=header]").forEach(function (el) {
      el.className = "site-header";
      el.innerHTML =
        '<div class="wrap">' + wordmark() +
        '<nav class="nav" aria-label="Main"><a href="#" aria-current="page">Home</a><a href="#">Skills</a><a href="#">Categories</a><a href="#">Collections</a></nav>' +
        '<div class="header-actions"><a class="btn btn-primary" href="#" style="min-height:2.5rem">Add a skill</a>' +
        '<button class="icon-btn" type="button" data-theme-toggle aria-label="Toggle dark mode">' +
        '<svg class="sun" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>' +
        '<svg class="moon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z"/></svg></button></div></div>';
    });
    document.querySelectorAll("[data-mount=footer]").forEach(function (el) {
      el.className = "site-footer";
      el.innerHTML = '<div class="wrap"><p>' + SKILLS.length + " skills, one Markdown file each in the skills folder.</p><p>Star counts refresh every day.</p></div>";
    });
    document.querySelectorAll("[data-mount=switcher]").forEach(function (el) {
      var cur = el.getAttribute("data-current");
      el.className = "mock-bar";
      el.innerHTML =
        '<nav aria-label="Mockups">' +
        (/^(opt|options)/.test(cur) ? MARKET_PAGES : /^detail/.test(cur) ? DETAIL_PAGES : PAGES).map(function (p) {
          return '<a href="' + p[0] + '"' + (p[0] === cur ? " aria-current=page" : "") + ">" + p[1] + "</a>";
        }).join("") + "</nav>";
    });
    document.querySelectorAll("[data-theme-toggle]").forEach(function (b) {
      b.addEventListener("click", function () {
        var dark = root.classList.toggle("dark");
        try {
          localStorage.setItem("theme", dark ? "dark" : "light");
        } catch (e) {}
      });
    });
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest('a[href="#"]');
      if (a) e.preventDefault();
    });
  }

  function tabs(el) {
    var list = el.querySelector("[role=tablist]");
    var btns = [].slice.call(list.querySelectorAll("[role=tab]"));
    var panels = [].slice.call(el.querySelectorAll("[role=tabpanel]"));
    function select(i, focus) {
      btns.forEach(function (b, j) {
        b.setAttribute("aria-selected", j === i);
        b.tabIndex = j === i ? 0 : -1;
        panels[j].hidden = j !== i;
      });
      if (focus) btns[i].focus();
    }
    btns.forEach(function (b, i) {
      b.addEventListener("click", function () {
        select(i);
      });
      b.addEventListener("keydown", function (e) {
        var n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: btns.length - 1 }[e.key];
        if (n === undefined) return;
        e.preventDefault();
        select((n + btns.length) % btns.length, true);
      });
    });
    select(0);
  }

  // Search with live results; arrow keys move, "/" focuses the field.
  function palette(el, limit) {
    var input = el.querySelector("input");
    var list = el.querySelector("[data-results]");
    var active = 0;
    var shown = [];
    function render() {
      var q = input.value.trim().toLowerCase();
      shown = (q
        ? SKILLS.filter(function (s) {
            return (s.name + " " + s.summary + " " + s.tags.join(" ") + " " + cat(s).name).toLowerCase().indexOf(q) > -1;
          }).sort(function (a, b) { return b.stars - a.stars; })
        : trending
      ).slice(0, limit || 5);
      active = Math.min(active, Math.max(shown.length - 1, 0));
      var label = el.querySelector("[data-label]");
      if (label) label.textContent = q ? shown.length + (shown.length === 1 ? " match" : " matches") : "Trending now";
      list.innerHTML = shown.length
        ? shown.map(function (s, i) {
            var c = cat(s);
            return '<li role="option" aria-selected="' + (i === active) + '" data-i="' + i + '" style="' + hv(c) + '"><span class="cat-tile">' + icon(c.id) + '</span><span class="pal-text"><b>' + esc(s.name) + "</b><small>" + esc(s.summary) + '</small></span><span class="stars nums">' + STAR + fmt(s.stars) + "</span></li>";
          }).join("")
        : '<li class="pal-empty">No skill matches "' + esc(input.value) + '". Try a category name instead.</li>';
    }
    input.addEventListener("input", function () { active = 0; render(); });
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        active = (active + (e.key === "ArrowDown" ? 1 : -1) + shown.length) % (shown.length || 1);
        render();
      }
    });
    list.addEventListener("mousemove", function (e) {
      var li = e.target.closest("li[data-i]");
      if (li && +li.dataset.i !== active) { active = +li.dataset.i; render(); }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "/" && document.activeElement !== input && !/input|textarea/i.test(document.activeElement.tagName)) {
        e.preventDefault();
        input.focus();
      }
    });
    render();
  }

  // Horizontal shelf with previous and next buttons.
  function shelf(el) {
    var track = el.querySelector("[data-track]");
    var prev = el.querySelector("[data-prev]");
    var next = el.querySelector("[data-next]");
    function update() {
      prev.disabled = track.scrollLeft < 8;
      next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 8;
    }
    function go(dir) {
      track.scrollBy({ left: dir * track.clientWidth * 0.85, behavior: "smooth" });
    }
    prev.addEventListener("click", function () { go(-1); });
    next.addEventListener("click", function () { go(1); });
    track.addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    update();
  }

  window.AS = {
    cats: CATS, skills: SKILLS, popular: popular, trending: trending, latest: latest, fresh: fresh, featured: featured,
    totalStars: totalStars, fmt: fmt, ago: ago, esc: esc, icon: icon, star: STAR, searchIcon: SEARCH, arrow: ARROW,
    avatar: avatar, card: card, cat: cat, hv: hv, tabs: tabs, palette: palette, shelf: shelf,
  };
  document.addEventListener("DOMContentLoaded", mount);
})();
