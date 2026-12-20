/* Sample data and renderers for the MCP server and agent mockups. Needs shared.js (global AS). Star counts, versions and dates are sample values. */
(function () {
  var A = AS;
  var esc = A.esc;
  var fmt = A.fmt;
  var TODAY = Date.parse("2026-12-15");
  var KEY = { skills: "skill", mcp: "mcp", agents: "agent" };
  function opt() { return document.body.getAttribute("data-opt") || "1"; }
  function detailHref(type, slug) { return "opt" + opt() + "-detail.html?type=" + type + "&" + KEY[type] + "=" + slug; }
  function listHref(type) { return "opt" + opt() + "-list.html?type=" + type; }

  function days(d) { return Math.round((TODAY - Date.parse(d)) / 864e5); }
  function ago(d) {
    var n = days(d);
    return n <= 0 ? "today" : n === 1 ? "yesterday" : n < 30 ? n + " days ago" : n < 60 ? "1 month ago" : Math.round(n / 30) + " months ago";
  }
  function longDate(d) { return new Date(d + "T00:00:00Z").toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }); }
  function hv(c) { return "--hue:" + c.hue + ";--ct:0.14;--cl:0.1;--cd:0.12"; }
  function svg(path, cls) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' + (cls ? ' class="' + cls + '"' : "") + ">" + path + "</svg>"; }
  function param(name) { return new URLSearchParams(location.search).get(name); }

  var IC = {
    local: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
    remote: '<path d="M7 18a4 4 0 0 1-.5-7.97A6 6 0 0 1 18 9.5a4.25 4.25 0 0 1-.5 8.5z"/>',
    hybrid: '<path d="M12 3 3 8l9 5 9-5z"/><path d="m3 13 9 5 9-5"/>',
    developer: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
    browser: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    web: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    docs: '<path d="M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2zM22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7z"/>',
    design: '<path d="M12 3a9 9 0 0 0 0 18c1.2 0 1.8-.8 1.8-1.7 0-1.3-1-1.6-1-2.5 0-.9.8-1.6 1.8-1.6H18a3 3 0 0 0 3-3C21 6.5 17 3 12 3Z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7.5" r="1"/><circle cx="15" cy="7.5" r="1"/>',
    automation: '<circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="12" r="2"/><path d="M6 7v10M8 12h8"/>',
    data: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    shield: '<path d="M12 3 4 6v6c0 4.5 3.4 7.8 8 9 4.6-1.2 8-4.5 8-9V6z"/><path d="m8.5 12 2.5 2.5L16 10"/>',
  };
  function ic(id, cls) { return svg(IC[id] || "", cls); }

  var MCAT = {};
  [
    { id: "developer", name: "Developer tools", hue: 235 },
    { id: "browser", name: "Browser and testing", hue: 165 },
    { id: "web", name: "Search and scraping", hue: 200 },
    { id: "docs", name: "Docs and knowledge", hue: 50 },
    { id: "design", name: "Design", hue: 320 },
    { id: "automation", name: "Automation", hue: 125 },
    { id: "data", name: "Data and charts", hue: 20 },
  ].forEach(function (c) { MCAT[c.id] = c; });

  var ACAT = {};
  [
    { id: "review", name: "Review and security", hue: 20, glyph: "quality" },
    { id: "planning", name: "Planning and architecture", hue: 125 },
    { id: "research", name: "Research and docs", hue: 200 },
    { id: "testing", name: "Testing and QA", hue: 165 },
    { id: "design", name: "Design", hue: 320 },
    { id: "writing", name: "Writing", hue: 50 },
  ].forEach(function (c) { ACAT[c.id] = c; });

  var AICON = { review: "shield", planning: "automation", research: "docs", testing: "browser", design: "design", writing: "info" };
  var SERVICE = { local: "Local", remote: "Remote", hybrid: "Hybrid" };
  var SERVICE_NOTE = {
    local: "Runs on your machine as a child process of your agent.",
    remote: "Hosted by the publisher. Nothing to run, you connect to a URL.",
    hybrid: "Run it locally, or connect to the publisher's hosted endpoint.",
  };
  var RUNTIME = { npx: "npx", uvx: "uvx", docker: "docker", remote: "URL" };
  var AUTH = { none: "None", "key-opt": "API key (optional)", key: "API key", oauth: "OAuth or token" };

  // Tools are [name, description, "param,required*", mode].
  var MCPS = [
    { slug: "context7", name: "Context7", repo: "upstash/context7", cat: "docs", stars: 57700, weekly: 1900, updated: "2026-12-14", featured: 1, service: "hybrid", runtime: "npx", pkg: "@upstash/context7-mcp", url: "https://mcp.context7.com/mcp", auth: "key-opt", lang: "TypeScript", license: "MIT", version: "2.2.0",
      summary: "Up-to-date, version-specific documentation and code examples for libraries, pulled into your agent's prompt.", tags: ["docs", "libraries", "code-examples"],
      env: [["CONTEXT7_API_KEY", "Raises rate limits. Sent as a header on the hosted endpoint.", "optional", 1]], access: ["Network"],
      requires: "Node.js 18 or newer for the local server.",
      tools: [["resolve-library-id", "Resolve a library name to a Context7-compatible library ID.", "query*,libraryName*", "read"], ["query-docs", "Fetch documentation and code examples for a library ID.", "libraryId*,query*", "read"]] },
    { slug: "playwright-mcp", name: "Playwright MCP", repo: "microsoft/playwright-mcp", cat: "browser", stars: 40300, weekly: 1200, updated: "2026-12-13", featured: 1, service: "local", runtime: "npx", pkg: "@playwright/mcp@latest", auth: "none", lang: "TypeScript", license: "Apache-2.0", version: "0.0.41",
      summary: "Browser automation through structured accessibility snapshots, so an agent can drive pages without screenshots.", tags: ["browser", "testing", "automation"],
      env: [], access: ["Network", "Browser"], requires: "Node.js 18 or newer and a browser Playwright can launch.",
      tools: [["browser_navigate", "Open a URL in the browser.", "url*", "read"], ["browser_snapshot", "Capture an accessibility snapshot of the current page.", "", "read"], ["browser_click", "Click an element from the snapshot.", "element*,ref*", "write"], ["browser_type", "Type text into an editable element.", "element*,ref*,text*,submit", "write"], ["browser_evaluate", "Run JavaScript in the page.", "function*", "danger"]] },
    { slug: "github-mcp-server", name: "GitHub MCP Server", repo: "github/github-mcp-server", cat: "developer", stars: 26400, weekly: 900, updated: "2026-12-15", featured: 1, service: "hybrid", runtime: "docker", pkg: "ghcr.io/github/github-mcp-server", url: "https://api.githubcopilot.com/mcp/", auth: "oauth", lang: "Go", license: "MIT", version: "1.4.0",
      summary: "Read and manage repositories, issues, pull requests and workflows from your agent, with toolsets you can switch on one by one.", tags: ["github", "pull-requests", "issues"],
      env: [["GITHUB_PERSONAL_ACCESS_TOKEN", "Token the local server uses. Scope it to what the agent needs.", "required", 1], ["GITHUB_TOOLSETS", "Comma-separated toolsets to enable, for example repos,issues.", "optional", 0]], access: ["Network", "Account"],
      requires: "Docker for the local server, or a client that supports remote MCP.",
      tools: [["search_repositories", "Search public repositories.", "query*", "read"], ["get_pull_request", "Read a pull request, including its diff.", "owner*,repo*,pullNumber*", "read"], ["create_issue", "Open an issue in a repository.", "owner*,repo*,title*,body", "write"], ["merge_pull_request", "Merge a pull request.", "owner*,repo*,pullNumber*", "danger"]] },
    { slug: "microsoft-learn-mcp", name: "Microsoft Learn MCP", repo: "MicrosoftDocs/mcp", cat: "docs", stars: 2045, weekly: 60, updated: "2026-11-26", featured: 0, service: "remote", runtime: "remote", url: "https://learn.microsoft.com/api/mcp", auth: "none", lang: "Markdown", license: "CC-BY-4.0", version: "1.0.0",
      summary: "Official Microsoft documentation for your agent: search, code samples and full page fetch, with no sign-in.", tags: ["docs", "microsoft", "azure"],
      env: [], access: ["Network"], requires: "A client that supports remote MCP over HTTP.",
      tools: [["microsoft_docs_search", "Search official Microsoft and Azure documentation.", "query*", "read"], ["microsoft_code_sample_search", "Find code samples in the docs.", "query*,language", "read"], ["microsoft_docs_fetch", "Fetch a docs page as Markdown.", "url*", "read"]] },
    { slug: "tavily-mcp", name: "Tavily MCP", repo: "tavily-ai/tavily-mcp", cat: "web", stars: 2500, weekly: 110, updated: "2026-12-09", featured: 1, service: "hybrid", runtime: "npx", pkg: "tavily-mcp", url: "https://mcp.tavily.com/mcp", auth: "key", lang: "TypeScript", license: "MIT", version: "0.2.9",
      summary: "Real-time web search, extraction, site mapping and crawling for agents, through the Tavily API.", tags: ["search", "crawl", "extract"],
      env: [["TAVILY_API_KEY", "Your Tavily API key.", "required", 1]], access: ["Network"], requires: "Node.js 18 or newer and a Tavily API key.",
      tools: [["tavily-search", "Search the web and return ranked results.", "query*,max_results", "read"], ["tavily-extract", "Extract page content from URLs.", "urls*", "read"], ["tavily-map", "Map the structure of a site.", "url*", "read"], ["tavily-crawl", "Crawl a site from a starting URL.", "url*,max_depth", "read"]] },
    { slug: "chrome-devtools-mcp", name: "Chrome DevTools MCP", repo: "ChromeDevTools/chrome-devtools-mcp", cat: "browser", stars: 13000, weekly: 700, updated: "2026-12-12", featured: 0, service: "local", runtime: "npx", pkg: "chrome-devtools-mcp@latest", auth: "none", lang: "TypeScript", license: "Apache-2.0", version: "0.12.0",
      summary: "Let your coding agent control and inspect a live Chrome browser for automation, debugging and performance analysis.", tags: ["chrome", "debugging", "performance"],
      env: [], access: ["Network", "Browser"], requires: "Node.js 22 or newer and a current stable Chrome.", tools: [] },
    { slug: "firecrawl-mcp", name: "Firecrawl MCP", repo: "mendableai/firecrawl-mcp-server", cat: "web", stars: 3300, weekly: 90, updated: "2026-12-05", featured: 0, service: "local", runtime: "npx", pkg: "firecrawl-mcp", auth: "key", lang: "TypeScript", license: "MIT", version: "1.9.0",
      summary: "Web scraping, batch jobs and structured extraction, against the cloud API or a self-hosted instance.", tags: ["scraping", "extraction", "crawl"],
      env: [["FIRECRAWL_API_KEY", "API key for the cloud service.", "required", 1], ["FIRECRAWL_API_URL", "Base URL of a self-hosted instance.", "optional", 0]], access: ["Network"], requires: "Node.js 18 or newer.", tools: [] },
    { slug: "figma-context-mcp", name: "Framelink Figma MCP", repo: "GLips/Figma-Context-MCP", cat: "design", stars: 11500, weekly: 380, updated: "2026-12-02", featured: 0, service: "local", runtime: "npx", pkg: "figma-developer-mcp", auth: "key", lang: "TypeScript", license: "MIT", version: "0.6.1",
      summary: "Give your agent the layout and style data of a Figma file, so generated UI matches the design.", tags: ["figma", "design-to-code", "ui"],
      env: [["FIGMA_API_KEY", "Figma personal access token.", "required", 1]], access: ["Network", "Account"], requires: "Node.js 18 or newer.", tools: [] },
    { slug: "desktop-commander", name: "Desktop Commander", repo: "wonderwhy-er/DesktopCommanderMCP", cat: "developer", stars: 3400, weekly: 70, updated: "2026-12-10", featured: 0, service: "local", runtime: "npx", pkg: "@wonderwhy-er/desktop-commander", auth: "none", lang: "TypeScript", license: "MIT", version: "0.2.2",
      summary: "Terminal commands and file editing for your agent, with long-running process control.", tags: ["terminal", "files", "shell"],
      env: [], access: ["Shell", "Filesystem"], requires: "Node.js 18 or newer.", tools: [] },
    { slug: "reference-servers", name: "Reference servers", repo: "modelcontextprotocol/servers", cat: "developer", stars: 92200, weekly: 1500, updated: "2026-12-11", featured: 0, service: "local", runtime: "npx", pkg: "@modelcontextprotocol/server-filesystem", auth: "none", lang: "TypeScript", license: "MIT", version: "2026.12.1",
      summary: "The official collection of reference servers: filesystem, memory, fetch, sequential thinking and more.", tags: ["official", "filesystem", "memory"],
      env: [], access: ["Filesystem"], requires: "Node.js 18 or newer, or uvx for the Python servers.", tools: [] },
    { slug: "n8n-mcp", name: "n8n MCP", repo: "czlonkowski/n8n-mcp", cat: "automation", stars: 9200, weekly: 420, updated: "2026-12-08", featured: 0, service: "local", runtime: "npx", pkg: "n8n-mcp", auth: "key-opt", lang: "TypeScript", license: "MIT", version: "2.12.0",
      summary: "Node documentation, properties and operations for n8n, so an agent can build and validate workflows.", tags: ["n8n", "workflows", "nodes"],
      env: [["N8N_API_URL", "Your n8n base URL, to manage workflows from the agent.", "optional", 0], ["N8N_API_KEY", "n8n API key.", "optional", 1]], access: ["Network"], requires: "Node.js 18 or newer.", tools: [] },
    { slug: "mcp-server-chart", name: "MCP Server Chart", repo: "antvis/mcp-server-chart", cat: "data", stars: 3100, weekly: 130, updated: "2026-12-06", featured: 0, service: "local", runtime: "npx", pkg: "@antv/mcp-server-chart", auth: "none", lang: "TypeScript", license: "MIT", version: "0.9.0",
      summary: "Generate more than twenty kinds of charts from data your agent already has, using AntV.", tags: ["charts", "visualization", "antv"],
      env: [], access: ["Network"], requires: "Node.js 18 or newer.", tools: [] },
    { slug: "git-mcp", name: "GitMCP", repo: "idosal/git-mcp", cat: "docs", stars: 8500, weekly: 310, updated: "2026-12-04", featured: 0, service: "remote", runtime: "remote", url: "https://gitmcp.io/owner/repo", auth: "none", lang: "TypeScript", license: "Apache-2.0", version: "1.0.0",
      summary: "Turn any GitHub project into a documentation hub, so your agent reads current docs and code. Hosted, no setup.", tags: ["github", "docs", "hosted"],
      env: [], access: ["Network"], requires: "A client that supports remote MCP.", tools: [] },
  ];

  var A_FORMAT = { copilot: "Copilot", claude: "Claude Code" };
  var A_TOOL = { read: "Read files", search: "Search code", edit: "Edit files", run: "Run commands", web: "Browse the web" };

  // Agents are single Markdown files with front matter, so the page can show and copy the real file.
  var AGENTS = [
    { slug: "code-reviewer", name: "Code reviewer", emoji: "🔍", repo: "anthropics/claude-code", cat: "review", stars: 71000, weekly: 1400, updated: "2026-12-13", featured: 1, formats: ["copilot", "claude"], tools: ["read", "search"], mcp: ["github-mcp-server"], skills: ["superpowers"], model: "Any",
      summary: "Reviews a diff for bugs, logic errors, security problems and project conventions, and reports only what it is confident about.", tags: ["review", "bugs", "conventions"],
      steps: ["Read the diff and the files it touches.", "Check each change against the project's own conventions.", "Report issues with a confidence score and drop anything below 80."],
      ask: "Review my staged changes before I open a PR.", reply: "Reviewed 6 files. Two issues above the confidence bar: `parseRange` skips the empty-string case, and the retry loop in `sync.ts` never resets its counter. Everything else follows the repo's conventions." },
    { slug: "code-architect", name: "Code architect", emoji: "🏗️", repo: "anthropics/claude-code", cat: "planning", stars: 71000, weekly: 1400, updated: "2026-12-13", featured: 0, formats: ["copilot", "claude"], tools: ["read", "search"], mcp: [], skills: ["superpowers"], model: "Any",
      summary: "Designs a feature by reading the existing patterns first, then returns a blueprint with files, components and build order.", tags: ["architecture", "planning", "design"],
      steps: ["Map the layers and conventions that already exist.", "Choose one approach and say why.", "List files to create or change, in the order to build them."],
      ask: "Plan the settings page. Follow how the other pages are built.", reply: "Existing pages use a server loader plus a client form. Blueprint: add `settings/loader.ts`, `SettingsForm.tsx`, then wire the route. Build order: loader, form, route, tests." },
    { slug: "code-explorer", name: "Code explorer", emoji: "🧭", repo: "anthropics/claude-code", cat: "research", stars: 71000, weekly: 1400, updated: "2026-12-13", featured: 0, formats: ["copilot", "claude"], tools: ["read", "search"], mcp: [], skills: [], model: "Any",
      summary: "Traces how an existing feature works, from entry point to data layer, so you can change it with confidence.", tags: ["exploration", "tracing", "onboarding"],
      steps: ["Find the entry points.", "Follow the call path and note each layer.", "Summarise the abstractions and what depends on them."],
      ask: "How does login reach the database?", reply: "`POST /login` hits `AuthController`, which calls `SessionService.create`, then `UserRepository.findByEmail`. Passwords are checked in `PasswordHasher`; sessions are stored in Redis." },
    { slug: "tdd-guide", name: "TDD guide", emoji: "✅", repo: "affaan-m/everything-claude-code", cat: "testing", stars: 322632, weekly: 2800, updated: "2026-12-14", featured: 1, formats: ["claude"], tools: ["read", "search", "edit", "run"], mcp: [], skills: ["superpowers", "everything-claude-code"], model: "Any",
      summary: "Drives a red, green, refactor loop: it writes the failing test first, then the smallest change that passes.", tags: ["tdd", "tests", "refactoring"],
      steps: ["Write one failing test for the next behaviour.", "Make it pass with the smallest change.", "Refactor with the tests green, then repeat."],
      ask: "Add a discount rule for orders over 100.", reply: "Red: added `applies_ten_percent_over_100`, it fails. Green: one branch in `total()`. Refactor: pulled the threshold into a constant. 14 tests pass." },
    { slug: "planner", name: "Planner", emoji: "🗺️", repo: "affaan-m/everything-claude-code", cat: "planning", stars: 322632, weekly: 2800, updated: "2026-12-14", featured: 0, formats: ["copilot", "claude"], tools: ["read", "search"], mcp: [], skills: ["everything-claude-code"], model: "Any",
      summary: "Turns a vague request into an ordered plan with risks and checkpoints, and waits for your approval before anyone edits code.", tags: ["planning", "risks", "checkpoints"],
      steps: ["Restate the goal and the constraints.", "Break the work into small, verifiable steps.", "List risks and what to check after each step."],
      ask: "Migrate our auth to sessions without downtime.", reply: "Plan in 5 steps: dual-write sessions, shadow-read, flip reads, remove tokens, clean up. Biggest risk is clock skew between nodes; check it after step 2." },
    { slug: "security-reviewer", name: "Security reviewer", emoji: "🛡️", repo: "affaan-m/everything-claude-code", cat: "review", stars: 322632, weekly: 2800, updated: "2026-12-10", featured: 0, formats: ["copilot", "claude"], tools: ["read", "search"], mcp: ["github-mcp-server"], skills: [], model: "Any",
      summary: "Looks for injection, broken access control, leaked secrets and unsafe deserialisation, and explains each finding with a fix.", tags: ["security", "owasp", "secrets"],
      steps: ["List the entry points that take outside input.", "Check each against the OWASP Top 10.", "Report findings with severity and a concrete fix."],
      ask: "Check the upload endpoint.", reply: "High: file type is trusted from the client header. Medium: the path is built from the original file name. Fix both by validating content type server-side and generating the name." },
    { slug: "docs-researcher", name: "Docs researcher", emoji: "📚", repo: "MicrosoftDocs/mcp", cat: "research", stars: 2045, weekly: 60, updated: "2026-11-26", featured: 0, formats: ["copilot", "claude"], tools: ["read", "web"], mcp: ["microsoft-learn-mcp", "context7"], skills: ["microsoft-learn-mcp"], model: "Any",
      summary: "Answers library and Azure questions from official documentation, with the page it used for every claim.", tags: ["docs", "azure", "citations"],
      steps: ["Search the official docs first.", "Fetch the page and quote the relevant part.", "Answer, and link every claim to its source."],
      ask: "What are the Azure Functions timeout limits?", reply: "On the Consumption plan the default is 5 minutes and the maximum is 10. On Premium and Dedicated plans the default is 30 minutes, with no hard maximum. Source: the Functions scale and hosting page." },
    { slug: "design-reviewer", name: "Design reviewer", emoji: "🎨", repo: "nextlevelbuilder/ui-ux-pro-max-skill", cat: "design", stars: 163532, weekly: 1700, updated: "2026-12-07", featured: 0, formats: ["copilot", "claude"], tools: ["read", "search", "edit"], mcp: ["figma-context-mcp"], skills: ["ui-ux-pro-max-skill"], model: "Any",
      summary: "Compares built UI with the Figma file and flags spacing, colour, type and accessibility drift, then proposes the fix.", tags: ["ui", "accessibility", "figma"],
      steps: ["Read the design frame through the Figma server.", "Compare it with the component code.", "Report drift, ranked by how visible it is."],
      ask: "Does the pricing card match the design?", reply: "Three differences: the card radius is 12px, the design says 16px; the price uses the body weight, the design uses 700; the muted text is 3.9:1 contrast, below the 4.5:1 target." },
    { slug: "browser-tester", name: "Browser tester", emoji: "🧪", repo: "microsoft/playwright-mcp", cat: "testing", stars: 40300, weekly: 1200, updated: "2026-12-13", featured: 0, formats: ["copilot", "claude"], tools: ["read", "run", "web"], mcp: ["playwright-mcp", "chrome-devtools-mcp"], skills: [], model: "Any",
      summary: "Opens your app in a real browser, walks the main flows and reports what broke, with the steps to reproduce it.", tags: ["e2e", "browser", "qa"],
      steps: ["Start the app and open the entry page.", "Walk the flow from the request, checking each state.", "Report failures with steps, a snapshot and console errors."],
      ask: "Test the sign-up flow on localhost:3000.", reply: "Sign-up works with valid input. Failure: submitting an empty email shows no error and the button stays disabled. Console: `TypeError: cannot read 'trim' of undefined` in `SignupForm`." },
    { slug: "release-notes-writer", name: "Release notes writer", emoji: "✍️", repo: "The-PR-Agent/pr-agent", cat: "writing", stars: 17053, weekly: 300, updated: "2026-11-30", featured: 0, formats: ["claude"], tools: ["read", "search"], mcp: ["github-mcp-server"], skills: ["pr-agent"], model: "Any",
      summary: "Reads merged pull requests since the last tag and writes plain release notes grouped by what changed for users.", tags: ["changelog", "release", "writing"],
      steps: ["List merged pull requests since the last tag.", "Group them by user-visible change.", "Write short notes and link each pull request."],
      ask: "Write the notes for v2.3.", reply: "**New:** dark mode for the dashboard (#412). **Fixed:** export no longer drops the last row (#418). **Changed:** the default page size is now 50 (#421)." },
  ];

  // Every distinct tag gets its own hue, spread out with the golden angle, like the live site.
  var HUE = {};
  (function () {
    var all = {};
    [MCPS, AGENTS, A.skills].forEach(function (list) { list.forEach(function (x) { x.tags.forEach(function (t) { all[t] = 1; }); }); });
    Object.keys(all).sort().forEach(function (t, i) { HUE[t] = Math.round((i * 137.508) % 360); });
  })();
  function ctags(list, n) {
    return '<ul class="tags" aria-label="Tags">' + list.slice(0, n || 99).map(function (t) { return '<li class="ctag" style="--hue:' + HUE[t] + '">' + esc(t) + "</li>"; }).join("") + "</ul>";
  }

  MCPS.forEach(function (m) { m.owner = m.repo.split("/")[0]; m.days = days(m.updated); });
  AGENTS.forEach(function (a) { a.owner = a.repo.split("/")[0]; a.days = days(a.updated); });
  function bySlug(list, slug) { return list.filter(function (x) { return x.slug === slug; })[0]; }
  var SKILLS = A.skills;

  /* ---------- Cards ---------- */
  function svc(m) { return '<span class="svc" data-k="' + m.service + '">' + ic(m.service) + SERVICE[m.service] + "</span>"; }

  function mcpCard(m, o) {
    var c = MCAT[m.cat];
    o = o || {};
    return '<article class="card" style="' + hv(c) + '"><div class="card-top">' + A.avatar(m) + '<p class="card-owner">' + esc(m.owner) + "</p>" +
      (o.rank ? '<span class="rank"><span class="sr-only">Rank </span>' + o.rank + "</span>" : "") + (m.featured ? '<span class="badge">Featured</span>' : "") + "</div>" +
      '<div class="card-body"><h3 class="card-name"><a href="' + detailHref("mcp", m.slug) + '">' + esc(m.name) + "</a></h3>" +
      '<p class="card-meta">' + svc(m) + '<span class="pill mono">' + RUNTIME[m.runtime] + '</span><span class="pill">' + (m.auth === "none" ? "No sign-in" : AUTH[m.auth]) + "</span></p>" +
      '<p class="card-sum">' + esc(m.summary) + "</p>" + ctags(m.tags, 3) + "</div>" +
      '<div class="card-foot"><p class="stars nums">' + A.star + fmt(m.stars) + '</p><p class="card-cat"><i class="cat-dot"></i>' + esc(c.name) + "</p></div></article>";
  }

  function agentCard(a, o) {
    var c = ACAT[a.cat];
    o = o || {};
    return '<article class="card" style="' + hv(c) + '"><div class="card-top"><span class="emoji" aria-hidden="true">' + a.emoji + '</span><p class="card-owner">' + esc(a.owner) + "</p>" +
      (o.rank ? '<span class="rank"><span class="sr-only">Rank </span>' + o.rank + "</span>" : "") + (a.featured ? '<span class="badge">Featured</span>' : "") + "</div>" +
      '<div class="card-body"><h3 class="card-name"><a href="' + detailHref("agents", a.slug) + '">' + esc(a.name) + "</a></h3>" +
      '<p class="card-meta">' + a.formats.map(function (f) { return '<span class="pill">' + A_FORMAT[f] + "</span>"; }).join("") + '<span class="pill">' + (a.tools.indexOf("edit") > -1 || a.tools.indexOf("run") > -1 ? "Can change files" : "Read-only") + "</span></p>" +
      '<p class="card-sum">' + esc(a.summary) + "</p>" + ctags(a.tags, 3) + "</div>" +
      '<div class="card-foot"><p class="stars nums">' + A.star + fmt(a.stars) + '</p><p class="card-cat"><i class="cat-dot"></i>' + esc(c.name) + "</p></div></article>";
  }

  function skillCard(s, o) {
    var c = A.cat(s);
    o = o || {};
    return '<article class="card" style="' + hv(c) + '"><div class="card-top">' + A.avatar(s) + '<p class="card-owner">' + esc(s.owner) + "</p>" +
      (o.rank ? '<span class="rank"><span class="sr-only">Rank </span>' + o.rank + "</span>" : "") + (s.featured ? '<span class="badge">Featured</span>' : "") + "</div>" +
      '<div class="card-body"><h3 class="card-name"><a href="' + detailHref("skills", s.slug) + '">' + esc(s.name) + "</a></h3>" +
      '<p class="card-sum">' + esc(s.summary) + "</p>" + ctags(s.tags, 3) + "</div>" +
      '<div class="card-foot"><p class="stars nums">' + A.star + fmt(s.stars) + '</p><p class="card-cat"><i class="cat-dot"></i>' + esc(c.name) + "</p></div></article>";
  }

  /* ---------- Page chrome ---------- */
  function kinds(current) {
    var items = [["skills", "Skills", SKILLS.length, listHref("skills")], ["mcp", "MCP servers", MCPS.length, listHref("mcp")], ["agents", "Agents", AGENTS.length, listHref("agents")]];
    return '<nav class="kinds" aria-label="Catalogue type">' + items.map(function (k) { return '<a href="' + k[3] + '"' + (k[0] === current ? " aria-current=page" : "") + ">" + k[1] + " <b>" + k[2] + "</b></a>"; }).join("") + "</nav>";
  }

  function chrome(kind) {
    var nav = document.querySelector(".nav");
    if (nav) {
      var rows = [["Home", "options.html", ""], ["Skills", listHref("skills"), "skills"], ["MCP servers", listHref("mcp"), "mcp"], ["Agents", listHref("agents"), "agents"], ["Categories", "#", ""], ["Collections", "#", ""]];
      nav.innerHTML = rows.map(function (r) { return '<a href="' + r[1] + '"' + (r[2] && r[2] === kind ? " aria-current=page" : "") + ">" + r[0] + "</a>"; }).join("");
    }
    var add = document.querySelector(".header-actions .btn");
    if (add) add.textContent = kind === "mcp" ? "Add a server" : kind === "agents" ? "Add an agent" : "Add a skill";
    document.title = document.title.replace(/awesome-skills mockup/, "awesome-skills option " + opt());
    var foot = document.querySelector(".site-footer .wrap");
    if (foot) foot.innerHTML = "<p>" + SKILLS.length + " skills, " + MCPS.length + " MCP servers and " + AGENTS.length + " agents. One Markdown file each.</p><p>Star counts refresh every day.</p>";
  }

  function hero(o) {
    return '<section class="m-hero" aria-labelledby="t"><div class="wrap"><div>' + kinds(o.kind) +
      '<h1 id="t" class="display">' + o.title + '</h1><p class="lede">' + o.lede + '</p><p class="hero-facts nums">' + o.facts + "</p></div>" +
      '<div class="agent-hint"><p><b>Using an agent?</b> It can read the whole catalogue as JSON, so you do not have to browse.</p>' +
      DS_cmd(o.prompt) + "</div></div></section>";
  }

  function DS_cmd(text) {
    return window.DS ? DS.cmd(text, true) : '<div class="cmd"><code class="plain" tabindex="0">' + esc(text) + "</code></div>";
  }

  /* ---------- Browse (list pages) ---------- */
  function browse(cfg) {
    var root = document.getElementById("browse");
    var st = { q: "", view: cfg.views[0].id, cat: {}, f: {} };
    cfg.groups.forEach(function (g) { st.f[g.key] = {}; });

    function count(fn) { return cfg.items.filter(fn).length; }
    var side = '<div class="f-group"><h3>Category</h3><ul>' + Object.keys(cfg.cats).map(function (id) {
      var c = cfg.cats[id];
      return '<li><label><input type="checkbox" data-cat="' + id + '"><i class="cat-dot" style="' + hv(c) + '"></i>' + esc(c.name) + "<small>" + count(function (i) { return i.cat === id; }) + "</small></label></li>";
    }).join("") + "</ul></div>" + cfg.groups.map(function (g) {
      return '<div class="f-group"><h3>' + esc(g.label) + "</h3><ul>" + g.options.filter(function (o) { return count(function (i) { return g.get(i).indexOf(o[0]) > -1; }); }).map(function (o) {
        return '<li><label><input type="checkbox" data-g="' + g.key + '" data-v="' + o[0] + '">' + esc(o[1]) + "<small>" + count(function (i) { return g.get(i).indexOf(o[0]) > -1; }) + "</small></label></li>";
      }).join("") + "</ul></div>";
    }).join("");

    var o = opt();
    var searchBar = '<div class="r-bar"><label class="search">' + A.searchIcon + '<span class="sr-only">' + esc(cfg.searchLabel) + '</span><input type="search" placeholder="' + esc(cfg.placeholder) + '" autocomplete="off"><span class="kbd" aria-hidden="true">/</span></label></div>';
    var viewTabs = '<div class="tabs" role="tablist" aria-label="Views">' + cfg.views.map(function (v, i) { return '<button class="tab" role="tab" type="button" data-view="' + v.id + '" aria-selected="' + (i === 0) + '">' + esc(v.label) + "</button>"; }).join("") + "</div>";
    var drops = '<div class="dd-row">' + cfg.groups.map(function (g) {
      return '<details class="dd" data-dd="' + g.key + '"><summary>' + esc(g.label) + '<b class="dd-n"></b></summary><div class="dd-pop"><ul>' + g.options.filter(function (op) { return count(function (i) { return g.get(i).indexOf(op[0]) > -1; }); }).map(function (op) {
        return '<li><label><input type="checkbox" data-g="' + g.key + '" data-v="' + op[0] + '">' + esc(op[1]) + "<small>" + count(function (i) { return g.get(i).indexOf(op[0]) > -1; }) + "</small></label></li>";
      }).join("") + "</ul></div></details>";
    }).join("") + "</div>";
    var chipRow = '<div class="chip-row" role="group" aria-label="Category">' + Object.keys(cfg.cats).map(function (id) {
      var c = cfg.cats[id];
      return '<label class="fchip" style="' + hv(c) + '"><input type="checkbox" data-cat="' + id + '"><span><i class="cat-dot"></i>' + esc(c.name) + "<small>" + count(function (i) { return i.cat === id; }) + "</small></span></label>";
    }).join("") + "</div>";
    var tiles = '<div class="cat-row" role="group" aria-label="Category">' + Object.keys(cfg.cats).map(function (id) {
      var c = cfg.cats[id];
      return '<label class="cat-card" style="' + hv(c) + '"><input type="checkbox" data-cat="' + id + '"><span class="cat-tile">' + cfg.icon(c) + '</span><b>' + esc(c.name) + "</b><small>" + (function (n) { return n + " " + (n === 1 ? cfg.one : cfg.many); })(count(function (i) { return i.cat === id; })) + "</small></label>";
    }).join("") + "</div>";

    if (o === "2") {
      root.classList.add("stack");
      root.innerHTML = '<div class="toolbar">' + searchBar + drops + "</div>" + chipRow + viewTabs + '<p class="r-meta" aria-live="polite"></p><ol class="rows" data-grid></ol>';
    } else if (o === "3") {
      root.classList.add("stack");
      root.innerHTML = tiles + '<div class="toolbar">' + searchBar + drops + '</div><p class="r-meta" aria-live="polite"></p><div data-grid></div>';
    } else {
      root.innerHTML = '<details class="filters"><summary>Filters</summary>' + side + "</details>" +
        '<div class="results">' + searchBar + viewTabs + '<p class="r-meta" aria-live="polite"></p><ul class="grid2 wide" data-grid></ul></div>';
      var det = root.querySelector("details");
      var sync = function () { det.open = innerWidth >= 1024; };
      sync();
      addEventListener("resize", sync);
    }
    document.addEventListener("click", function (e) {
      [].forEach.call(root.querySelectorAll("details.dd[open]"), function (d) { if (!d.contains(e.target)) d.open = false; });
    });

    function rowHtml(it, i, ranked) {
      var c = cfg.cats[it.cat];
      var top = cfg.items.reduce(function (n, x) { return Math.max(n, x.stars); }, 1);
      return '<li class="row" style="' + hv(c) + '"><span class="row-n nums">' + (ranked ? i + 1 : "") + "</span>" + cfg.lead(it) +
        '<div class="row-main"><h3><a class="row-link" href="' + detailHref(cfg.type, it.slug) + '">' + esc(it.name) + "</a>" + (it.featured ? ' <span class="badge">Featured</span>' : "") + '</h3><p class="row-sum">' + esc(it.summary) + '</p></div>' +
        '<div class="row-tags">' + ctags(it.tags, 2) + '</div><p class="row-cat"><i class="cat-dot"></i>' + esc(c.name) + '</p>' +
        '<div class="row-stat nums"><b class="stars">' + A.star + fmt(it.stars) + '</b><span class="bar"><i style="width:' + Math.max(4, Math.round(it.stars / top * 100)) + '%"></i></span><small>+' + fmt(it.weekly) + " this week</small></div></li>";
    }

    function shelfHtml(title, list, ranked) {
      return '<section class="shelf" data-shelf><header><h2>' + esc(title) + '</h2><div class="shelf-btns"><button type="button" data-prev aria-label="Previous">' + A.arrow + '</button><button type="button" data-next aria-label="Next">' + A.arrow + '</button></div></header><ul class="track" data-track>' +
        list.slice(0, 8).map(function (it, i) { return '<li class="shelf-item">' + cfg.card(it, ranked ? { rank: i + 1 } : {}) + "</li>"; }).join("") + "</ul></section>";
    }

    var input = root.querySelector("input[type=search]");
    var grid = root.querySelector("[data-grid]");
    var meta = root.querySelector(".r-meta");

    function match(it) {
      var q = st.q.trim().toLowerCase();
      if (q && (it.name + " " + it.summary + " " + it.tags.join(" ") + " " + it.owner + " " + cfg.cats[it.cat].name).toLowerCase().indexOf(q) < 0) return false;
      var cs = Object.keys(st.cat).filter(function (k) { return st.cat[k]; });
      if (cs.length && cs.indexOf(it.cat) < 0) return false;
      return cfg.groups.every(function (g) {
        var sel = Object.keys(st.f[g.key]).filter(function (k) { return st.f[g.key][k]; });
        if (!sel.length) return true;
        var have = g.get(it);
        return sel.some(function (v) { return have.indexOf(v) > -1; });
      });
    }

    function render() {
      var view = cfg.views.filter(function (v) { return v.id === st.view; })[0];
      var list = cfg.items.filter(match).filter(view.keep || function () { return true; }).sort(view.sort);
      var chips = [];
      Object.keys(st.cat).forEach(function (k) { if (st.cat[k]) chips.push(["cat", k, cfg.cats[k].name]); });
      cfg.groups.forEach(function (g) {
        Object.keys(st.f[g.key]).forEach(function (v) {
          if (st.f[g.key][v]) chips.push([g.key, v, g.options.filter(function (o) { return o[0] === v; })[0][1]]);
        });
      });
      meta.innerHTML = "<span><b>" + list.length + "</b> " + (list.length === 1 ? cfg.one : cfg.many) + "</span>" +
        chips.map(function (c) { return '<button class="clear-chip" type="button" data-clear="' + c[0] + "|" + c[1] + '">' + esc(c[2]) + ' <span aria-hidden="true">×</span><span class="sr-only">Remove filter</span></button>'; }).join("") +
        (chips.length || st.q ? '<button class="clear-chip" type="button" data-clear-all>Clear all</button>' : "");
      var empty = '<div class="empty"><b>Nothing matches</b>Try removing a filter, or search for a tag such as <code>' + esc(cfg.items[0].tags[0]) + "</code>.</div>";
      [].forEach.call(root.querySelectorAll("[data-dd]"), function (d) {
        var n = Object.keys(st.f[d.dataset.dd]).filter(function (k) { return st.f[d.dataset.dd][k]; }).length;
        d.querySelector(".dd-n").textContent = n ? n : "";
      });
      var active = st.q.trim() || chips.length;
      if (o === "3" && !active) {
        var by = function (s, k) { return cfg.items.slice().sort(s); };
        grid.innerHTML = shelfHtml("Most starred", by(byStars), true) + shelfHtml("Trending this week", by(function (a, b) { return b.weekly - a.weekly; }), true) +
          shelfHtml("Featured", cfg.items.filter(function (i) { return i.featured; }).sort(byStars)) + shelfHtml("Recently updated", by(function (a, b) { return a.days - b.days; }));
        [].forEach.call(grid.querySelectorAll("[data-shelf]"), A.shelf);
        meta.innerHTML = "<span><b>" + cfg.items.length + "</b> " + cfg.many + ". Search or pick a category to filter.</span>";
      } else if (o === "3") {
        grid.innerHTML = '<ul class="grid2 wide">' + (list.length ? list.map(function (it) { return "<li>" + cfg.card(it, {}) + "</li>"; }).join("") : '<li style="grid-column:1/-1">' + empty + "</li>") + "</ul>";
      } else if (o === "2") {
        grid.innerHTML = list.length ? list.map(function (it, i) { return rowHtml(it, i, view.ranked); }).join("") : "<li>" + empty + "</li>";
      } else {
        grid.innerHTML = list.length ? list.map(function (it, i) { return "<li>" + cfg.card(it, view.ranked ? { rank: i + 1 } : {}) + "</li>"; }).join("")
          : '<li style="grid-column:1/-1">' + empty + "</li>";
      }
    }

    input.addEventListener("input", function () { st.q = input.value; render(); });
    root.addEventListener("change", function (e) {
      var t = e.target;
      if (t.dataset.cat) st.cat[t.dataset.cat] = t.checked;
      else if (t.dataset.g) st.f[t.dataset.g][t.dataset.v] = t.checked;
      render();
    });
    root.addEventListener("click", function (e) {
      var tab = e.target.closest("[data-view]");
      if (tab) {
        st.view = tab.dataset.view;
        [].forEach.call(root.querySelectorAll("[data-view]"), function (b) { b.setAttribute("aria-selected", b === tab); });
        render();
        return;
      }
      var clear = e.target.closest("[data-clear]");
      if (clear) {
        var p = clear.dataset.clear.split("|");
        if (p[0] === "cat") st.cat[p[1]] = false; else st.f[p[0]][p[1]] = false;
        var box = root.querySelector(p[0] === "cat" ? '[data-cat="' + p[1] + '"]' : '[data-g="' + p[0] + '"][data-v="' + p[1] + '"]');
        if (box) box.checked = false;
        render();
        return;
      }
      if (e.target.closest("[data-clear-all]")) {
        st.q = ""; input.value = "";
        st.cat = {}; cfg.groups.forEach(function (g) { st.f[g.key] = {}; });
        [].forEach.call(root.querySelectorAll("input[type=checkbox]"), function (b) { b.checked = false; });
        render();
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "/" && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); input.focus(); }
    });
    render();
  }

  var byStars = function (a, b) { return b.stars - a.stars; };
  var VIEWS = [
    { id: "starred", label: "Most starred", sort: byStars, ranked: true },
    { id: "trending", label: "Trending", sort: function (a, b) { return b.weekly - a.weekly; }, ranked: true },
    { id: "featured", label: "Featured", keep: function (i) { return i.featured; }, sort: byStars },
    { id: "updated", label: "Recently updated", sort: function (a, b) { return a.days - b.days; } },
  ];
  function options(map) { return Object.keys(map).map(function (k) { return [k, map[k]]; }); }
  function totalStars(list) { return list.reduce(function (n, x) { return n + x.stars; }, 0); }

  function skillList() {
    var cats = {};
    A.cats.forEach(function (c) { cats[c.id] = c; });
    document.getElementById("top").innerHTML = hero({
      kind: "skills", title: "Skills that teach your agent how",
      lede: "Reusable instructions your agent loads when a task needs them. Each one is a Markdown file you can read before you install it.",
      facts: "<span><b>" + SKILLS.length + "</b> skills</span><span><b>" + fmt(totalStars(SKILLS)) + "</b> GitHub stars</span><span><b>" + A.cats.length + "</b> categories</span>",
      prompt: "Read https://example.github.io/awesome-skills/catalog/skills.json and install the best skills for this project.",
    });
    browse({
      items: SKILLS, cats: cats, views: VIEWS, card: skillCard, one: "skill", many: "skills", searchLabel: "Search skills", placeholder: "Search by name, tag or category",
      type: "skills", icon: function (c) { return A.icon(c.id); }, lead: function (i) { return '<span class="cat-tile">' + A.icon(i.cat) + "</span>"; },
      groups: [
        { key: "added", label: "Added", options: [["week", "This week"], ["quarter", "Last 3 months"], ["older", "Older"]], get: function (i) { return [i.days <= 7 ? "week" : i.days <= 90 ? "quarter" : "older"]; } },
        { key: "size", label: "Stars", options: [["big", "100k or more"], ["mid", "10k to 100k"], ["small", "Under 10k"]], get: function (i) { return [i.stars >= 1e5 ? "big" : i.stars >= 1e4 ? "mid" : "small"]; } },
      ],
    });
  }

  function mcpList() {
    document.getElementById("top").innerHTML = hero({
      kind: "mcp", title: "MCP servers your agent can call",
      lede: "Browse servers by what they do and where they run. Every page shows the install config for your client, the tools it exposes and what it can reach.",
      facts: "<span><b>" + MCPS.length + "</b> servers</span><span><b>" + fmt(totalStars(MCPS)) + "</b> GitHub stars</span><span><b>" + Object.keys(MCAT).length + "</b> categories</span>",
      prompt: "Read https://example.github.io/awesome-skills/catalog/mcp.json and help me pick and install an MCP server for this project.",
    });
    browse({
      items: MCPS, cats: MCAT, views: VIEWS, card: mcpCard, one: "server", many: "servers", searchLabel: "Search MCP servers", placeholder: "Search by name, tag or category",
      type: "mcp", icon: function (c) { return ic(c.id); }, lead: function (i) { return '<span class="cat-tile">' + ic(i.cat) + "</span>"; },
      groups: [
        { key: "service", label: "Where it runs", options: options(SERVICE), get: function (i) { return [i.service]; } },
        { key: "runtime", label: "Runtime", options: options(RUNTIME), get: function (i) { return [i.runtime]; } },
        { key: "auth", label: "Sign-in", options: options(AUTH), get: function (i) { return [i.auth]; } },
        { key: "lang", label: "Language", options: ["TypeScript", "Go", "Markdown"].map(function (l) { return [l, l]; }), get: function (i) { return [i.lang]; } },
      ],
    });
  }

  function agentList() {
    document.getElementById("top").innerHTML = hero({
      kind: "agents", title: "Agents ready to drop into your project",
      lede: "Each agent is one Markdown file. See the exact instructions, the tools it asks for, and which MCP servers and skills it works with before you add it.",
      facts: "<span><b>" + AGENTS.length + "</b> agents</span><span><b>" + fmt(totalStars(AGENTS)) + "</b> GitHub stars</span><span><b>" + Object.keys(ACAT).length + "</b> categories</span>",
      prompt: "Read https://example.github.io/awesome-skills/catalog/agents.json and add the best agent for reviewing pull requests here.",
    });
    browse({
      items: AGENTS, cats: ACAT, views: VIEWS, card: agentCard, one: "agent", many: "agents", searchLabel: "Search agents", placeholder: "Search by name, tag or category",
      type: "agents", icon: function (c) { return ic(AICON[c.id]); }, lead: function (i) { return '<span class="emoji" aria-hidden="true">' + i.emoji + "</span>"; },
      groups: [
        { key: "format", label: "Works in", options: options(A_FORMAT), get: function (i) { return i.formats; } },
        { key: "tools", label: "Tool access", options: options(A_TOOL), get: function (i) { return i.tools; } },
        { key: "uses", label: "Works with", options: [["mcp", "Uses MCP servers"], ["skills", "Uses skills"]], get: function (i) { var r = []; if (i.mcp.length) r.push("mcp"); if (i.skills.length) r.push("skills"); return r; } },
      ],
    });
  }

  /* ---------- Shared detail pieces ---------- */
  function crumbs(kind, label, c, name) {
    return '<nav class="crumbs" aria-label="Breadcrumb"><a href="' + listHref(kind) + '">' + label + '</a><span aria-hidden="true">/</span><a class="cat" href="#" style="' + hv(c) + '"><i class="cat-dot"></i>' + esc(c.name) + '</a><span aria-hidden="true">/</span><span aria-current="page">' + esc(name) + "</span></nav>";
  }
  function copyBtn(text, label) {
    return '<button class="btn" type="button" data-copy="' + esc(text) + '">' + DS.ICON.copy + '<span class="copy-label">' + label + "</span></button>";
  }
  function installBox(title, items) {
    return '<div class="install" data-install><div class="install-head"><h2>' + title + '</h2></div><div class="tabs" role="tablist" aria-label="' + esc(title) + '">' +
      items.map(function (x) { return '<button class="tab" role="tab" type="button">' + esc(x.label) + "</button>"; }).join("") + "</div>" +
      items.map(function (x) { return '<div role="tabpanel">' + x.html + (x.note ? '<p class="note">' + esc(x.note) + "</p>" : "") + "</div>"; }).join("") + "</div>";
  }
  function facts(rows) {
    return '<dl class="facts">' + rows.map(function (r) { return "<div><dt>" + r[0] + "</dt><dd>" + (r[2] ? r[1] : esc(r[1])) + "</dd></div>"; }).join("") + "</dl>";
  }
  function stats(x) {
    return '<dl class="stat-row nums"><div class="stat"><dt>' + A.star + 'GitHub stars</dt><dd>' + x.stars.toLocaleString("en-US") + '</dd></div><div class="stat"><dt>Stars this week</dt><dd>+' + x.weekly.toLocaleString("en-US") +
      '</dd></div><div class="stat"><dt>' + DS.ICON.fork + 'Forks</dt><dd>' + Math.round(x.stars * 0.08).toLocaleString("en-US") + '</dd></div><div class="stat"><dt>Updated</dt><dd style="font-size:1.25rem">' + ago(x.updated) + "</dd></div></dl>";
  }

  function discussion(name, repo) {
    return '<h2 class="panel-title">Discussion</h2>' +
      '<div class="react-row" aria-label="Reactions"><span class="react">👍 <span class="nums">128</span></span><span class="react">❤️ <span class="nums">31</span></span><span class="react">🚀 <span class="nums">12</span></span></div>' +
      '<div class="comments">' +
      '<article class="comment"><span class="avatar"><b>M</b></span><div><header><b>maya-dev</b><span>3 days ago</span></header><p>Set up in two minutes for ' + esc(name) + '. Worked first try in VS Code, and the access list on the sidebar told me what to expect.</p></div></article>' +
      '<article class="comment"><span class="avatar"><b>R</b></span><div><header><b>rafael-ops</b><span>2 weeks ago</span></header><p>Pinned the version in our team config. Release notes on the Versions tab made the upgrade easy to review.</p></div></article></div>' +
      '<div class="compose"><span>Comments are GitHub Discussions on <b>' + esc(repo) + '</b>. Sign in with GitHub to reply.</span><a class="btn" href="#">Sign in with GitHub</a></div>' +
      '<p class="muted" style="margin-block-start:1rem;max-width:46rem;font-size:.9rem">Mockup note: there is no backend, so star ratings and install counts are not shown. Reactions and comments come from GitHub Discussions.</p>';
  }

  /* ---------- MCP detail ---------- */
  function configs(m) {
    var n = m.slug;
    var args = m.runtime === "docker" ? ["run", "-i", "--rm", m.pkg] : m.runtime === "uvx" ? [m.pkg] : ["-y", m.pkg];
    var cmd = m.runtime === "docker" ? "docker" : m.runtime === "uvx" ? "uvx" : "npx";
    var envObj = {};
    m.env.filter(function (e) { return e[2] === "required"; }).forEach(function (e) { envObj[e[0]] = "<" + e[0].toLowerCase() + ">"; });
    var hasEnv = Object.keys(envObj).length > 0;
    var hosted = m.service === "remote" || (m.service === "hybrid" && !!m.url);
    function json(root, withType) {
      var s = hosted ? { type: "http", url: m.url } : withType ? { type: "stdio", command: cmd, args: args } : { command: cmd, args: args };
      if (!hosted && hasEnv) s.env = envObj;
      var o = {};
      o[root] = {};
      o[root][n] = s;
      return JSON.stringify(o, null, 2);
    }
    var flat = [cmd].concat(args).join(" ");
    var envFlags = Object.keys(envObj).map(function (k) { return "-e " + k + "=" + envObj[k] + " "; }).join("");
    var list = [
      { label: "VS Code", html: DS.cmd(json("servers", true), true), note: "Add to .vscode/mcp.json, or run MCP: Add Server from the Command Palette." },
      { label: "Cursor", html: DS.cmd(json("mcpServers", false), true), note: "Add to ~/.cursor/mcp.json, or .cursor/mcp.json for one project." },
      { label: "Claude Code", html: DS.cmd(hosted ? "claude mcp add --transport http " + n + " " + m.url : "claude mcp add " + envFlags + n + " -- " + flat, false), note: "Add --scope project to share it with your team through .mcp.json." },
      { label: "Codex", html: DS.cmd(hosted ? "codex mcp add " + n + " --url " + m.url : "codex mcp add " + n + " " + (hasEnv ? Object.keys(envObj).map(function (k) { return "--env " + k + "=" + envObj[k] + " "; }).join("") : "") + "-- " + flat, false), note: "Registers the server in ~/.codex/config.toml." },
      { label: "Gemini CLI", html: DS.cmd("gemini mcp add " + n + " " + (hosted ? "--transport http " + m.url : flat), false), note: "Sample command. Check your client's current syntax." },
    ];
    return list;
  }

  function versionList(m) {
    var p = m.version.split(".");
    var out = [];
    var notes = ["Tool descriptions are shorter, which saves tokens on every request.", "Fixes a crash when the first argument is empty.", "Adds a read-only mode and clearer error messages.", "Updates dependencies and the minimum Node.js version."];
    for (var i = 0; i < 4; i++) {
      var patch = Math.max(0, parseInt(p[2], 10) - i);
      var d = new Date(Date.parse(m.updated) - i * 19 * 864e5).toISOString().slice(0, 10);
      out.push({ v: p[0] + "." + p[1] + "." + patch, d: d, n: notes[i] });
    }
    return out;
  }

  function mcpDetail() {
    var m = bySlug(MCPS, param("mcp")) || MCPS[0];
    var c = MCAT[m.cat];
    document.title = m.name + ". MCP server. awesome-skills mockup";
    chrome("mcp");
    var cfgs = configs(m);
    var usedBy = AGENTS.filter(function (a) { return a.mcp.indexOf(m.slug) > -1; });
    var related = MCPS.filter(function (x) { return x.slug !== m.slug && x.cat === m.cat; }).concat(MCPS.filter(function (x) { return x.slug !== m.slug && x.cat !== m.cat; })).slice(0, 3);
    var prompt = "Install the \"" + m.name + "\" MCP server (" + m.repo + ") for this project. Use the config for my client, ask me for any required environment variable, and do not write secrets into files.";
    var keyRows = m.env.length ? '<div class="map"><table><thead><tr><th>Variable</th><th>Needed</th><th>Purpose</th></tr></thead><tbody>' + m.env.map(function (e) {
      return "<tr><td><code>" + esc(e[0]) + "</code>" + (e[3] ? ' <span class="pill" style="margin-inline-start:.4rem">secret</span>' : "") + "</td><td>" + esc(e[2]) + "</td><td>" + esc(e[1]) + "</td></tr>";
    }).join("") + "</tbody></table></div>" : '<p class="muted">No environment variables.</p>';

    var toolsHtml = m.tools.length
      ? '<label class="search tool-filter">' + A.searchIcon + '<span class="sr-only">Filter tools</span><input type="search" placeholder="Filter tools" data-tool-filter></label><ul class="tools">' + m.tools.map(function (t) {
        var ps = t[2] ? t[2].split(",") : [];
        return '<li class="tool" data-name="' + esc(t[0] + " " + t[1]) + '"><div class="tool-head"><code>' + esc(t[0]) + '</code><span class="mode" data-m="' + t[3] + '">' + (t[3] === "read" ? "Read-only" : t[3] === "write" ? "Changes data" : "Can be destructive") + "</span></div><p>" + esc(t[1]) + "</p>" +
          (ps.length ? '<div class="params"><span class="muted" style="font-size:.8rem">Parameters</span>' + ps.map(function (p) { return "<code" + (p.slice(-1) === "*" ? " data-req" : "") + ">" + esc(p.replace("*", "")) + "</code>"; }).join("") + "</div>" : "") + "</li>";
      }).join("") + "</ul>"
      : '<div class="empty"><b>Tools not captured yet</b>The build step starts the server once and records its tools/list response. Until then, open the repository to see the tool list.</div>';

    var vers = versionList(m);
    document.getElementById("app").innerHTML =
      '<div class="wrap head-wrap">' + crumbs("mcp", "MCP servers", c, m.name) +
      '<div class="ident" style="' + hv(c) + '"><span class="big-tile">' + ic(m.cat) + "</span><div>" +
      '<p class="byline" style="margin-block-end:.5rem">' + A.avatar(m) + '<a href="#">' + esc(m.owner) + "</a>" + (m.featured ? '<span class="badge">Featured</span>' : "") + svc(m) + "</p>" +
      '<h1 class="detail-title display" style="font-size:clamp(2.25rem,1.2rem + 4vw,3.5rem)">' + esc(m.name) + "</h1>" +
      '<p class="meta nums"><span class="stars">' + A.star + m.stars.toLocaleString("en-US") + "</span><span>v" + esc(m.version) + "</span><span>" + esc(m.lang) + "</span><span>" + esc(m.license) + "</span><span>Updated " + ago(m.updated) + "</span></p>" +
      '<p class="detail-sum">' + esc(m.summary) + "</p>" + ctags(m.tags) + "</div>" +
      '<div class="actions"><a class="btn btn-primary" href="https://github.com/' + esc(m.repo) + '">' + DS.ICON.gh + 'View on GitHub</a></div></div>' +
      '<div class="quick">' + installBox("Add it to your client", cfgs) +
      '<div class="quick-row">' + copyBtn(prompt, "Copy a prompt for your agent") + "<span>Your agent installs it and asks for any key it needs.</span></div></div></div>" +
      '<div class="wrap main-tabs" id="mt"><div class="tabs" role="tablist" aria-label="Server sections">' +
      '<button class="tab" role="tab" type="button">Overview</button><button class="tab" role="tab" type="button">Setup</button>' +
      '<button class="tab" role="tab" type="button">Tools <span class="tab-count">' + (m.tools.length || "?") + '</span></button>' +
      '<button class="tab" role="tab" type="button">Versions <span class="tab-count">' + vers.length + '</span></button><button class="tab" role="tab" type="button">Discussion</button></div>' +

      '<div role="tabpanel" class="panel-pad"><div class="two"><div><div class="stats-in">' + stats(m) + "</div>" +
      '<div class="callout"><span>' + ic(m.service) + "</span><div><b>" + SERVICE[m.service] + " service</b><p>" + SERVICE_NOTE[m.service] + " " + esc(m.requires) + "</p></div></div>" +
      '<h2 class="sub-title">Works with</h2>' + (usedBy.length ? '<div class="link-list">' + usedBy.map(function (a) { return '<a class="link-row" href="' + detailHref("agents", a.slug) + '" style="' + hv(ACAT[a.cat]) + '"><span class="emoji" aria-hidden="true">' + a.emoji + "</span><div><b>" + esc(a.name) + "</b><small>Agent. " + esc(a.summary) + '</small></div><span class="stars nums">' + A.star + fmt(a.stars) + "</span></a>"; }).join("") + "</div>" : '<p class="muted">No agent in the catalogue lists this server yet.</p>') +
      '<h2 class="sub-title">Related servers</h2><ul class="card-grid" style="grid-template-columns:repeat(auto-fill,minmax(15rem,1fr))">' + related.map(function (x) { return "<li>" + mcpCard(x) + "</li>"; }).join("") + "</ul></div>" +
      '<aside class="side" aria-label="Details"><section><h2>What it can reach</h2><div class="acc-list">' + (m.access.length ? m.access.map(function (a) { return '<span class="acc"' + (a === "Shell" || a === "Filesystem" ? ' data-risk="high"' : "") + ">" + a + "</span>"; }).join("") : '<span class="acc" data-risk="none">Nothing outside itself</span>') + '</div><p class="small">Taken from the tool list and setup. Review it before you give an agent write access.</p></section>' +
      "<section><h2>Details</h2>" + facts([["Category", c.name], ["Runs", SERVICE[m.service]], ["Runtime", RUNTIME[m.runtime]], ["Sign-in", AUTH[m.auth]], ["License", m.license], ["Version", m.version], ["Last push", longDate(m.updated)], ["Package", m.pkg || m.url, 0]]) + '</section><section><h2>Help</h2><div class="side-links"><a href="#">Report a problem ' + ic("ext") + '</a><a href="#">Suggest an edit on GitHub ' + ic("ext") + '</a><a href="#">Read the docs ' + ic("ext") + "</a></div></section></aside></div></div>" +

      '<div role="tabpanel" class="panel-pad"><h2 class="panel-title">Before you start</h2><div class="callout"><span>' + ic("info") + "</span><div><b>Requirements</b><p>" + esc(m.requires) + "</p></div></div>" +
      '<h2 class="sub-title">Environment variables</h2>' + keyRows +
      '<h2 class="sub-title">Check that it works</h2><p class="muted" style="max-width:44rem;margin-block-end:.75rem">Restart your client, then ask the agent to list the tools this server provides. You should see ' + (m.tools.length ? m.tools.slice(0, 2).map(function (t) { return "<code>" + esc(t[0]) + "</code>"; }).join(" and ") : "its tool list") + ".</p>" +
      '<h2 class="sub-title">Keep it safe</h2><ul class="prose" style="padding-inline-start:1.25rem;list-style:disc"><li>Keep keys in environment variables or your client\'s secret store, never in a committed file.</li><li>Pin a version in shared configs, for example <code>' + esc(m.pkg || "package") + "@" + esc(m.version) + "</code>.</li><li>Start with read-only tools and turn on the rest when you need them.</li></ul></div>" +

      '<div role="tabpanel" class="panel-pad"><h2 class="panel-title">Tools</h2>' + toolsHtml + "</div>" +
      '<div role="tabpanel" class="panel-pad"><h2 class="panel-title">Version history</h2><ol class="versions">' + vers.map(function (v, i) { return "<li><h3>v" + v.v + (i === 0 ? ' <span class="badge">Latest</span>' : "") + " <time>" + longDate(v.d) + "</time></h3><p>" + v.n + "</p></li>"; }).join("") + '</ol><p class="muted" style="font-size:.9rem">Taken from the repository\'s GitHub releases.</p></div>' +
      '<div role="tabpanel" class="panel-pad">' + discussion(m.name, m.repo) + "</div></div>";
    finish();
  }

  /* ---------- Agent detail ---------- */
  function agentFile(a) {
    return "---\nname: " + a.slug + "\ndescription: " + a.summary + "\ntools: [" + a.tools.join(", ") + "]\n" + (a.mcp.length ? "mcp: [" + a.mcp.join(", ") + "]\n" : "") + "---\n\n" +
      "You are a " + a.name.toLowerCase() + ". " + a.summary + "\n\n## How you work\n\n" + a.steps.map(function (s, i) { return (i + 1) + ". " + s; }).join("\n") + "\n\n## Rules\n\n- Stay inside the task you were given.\n- Say what you checked and what you did not.\n- Ask before any step that changes files outside the project.\n";
  }

  function agentDetail() {
    var a = bySlug(AGENTS, param("agent")) || AGENTS[0];
    var c = ACAT[a.cat];
    document.title = a.name + ". Agent. awesome-skills mockup";
    chrome("agents");
    var file = agentFile(a);
    var siblings = AGENTS.filter(function (x) { return x.slug !== a.slug && x.cat === a.cat; }).concat(AGENTS.filter(function (x) { return x.slug !== a.slug && x.cat !== a.cat; })).slice(0, 3);
    var raw = "https://raw.githubusercontent.com/" + a.repo + "/main/agents/" + a.slug;
    var installs = [];
    if (a.formats.indexOf("copilot") > -1) installs.push({ label: "VS Code and Copilot", html: DS.cmd("mkdir -p .github/agents && curl -fsSL " + raw + ".agent.md -o .github/agents/" + a.slug + ".agent.md", false), note: "Reload the window, then pick the agent from the chat agents list." });
    if (a.formats.indexOf("claude") > -1) installs.push({ label: "Claude Code", html: DS.cmd("mkdir -p .claude/agents && curl -fsSL " + raw + ".md -o .claude/agents/" + a.slug + ".md", false), note: "Use ~/.claude/agents instead to make it available in every project." });
    installs.push({ label: "Copy the file", html: DS.cmd(file, true), note: "Save it as the file name your client expects." });
    var prompt = "Add the \"" + a.name + "\" agent from " + a.repo + " to this project. Use the file format my client expects, and tell me which MCP servers and skills it needs.";
    var mcps = a.mcp.map(function (s) { return bySlug(MCPS, s); }).filter(Boolean);
    var skills = a.skills.map(function (s) { return bySlug(SKILLS, s); }).filter(Boolean);
    var danger = a.tools.indexOf("edit") > -1 || a.tools.indexOf("run") > -1;

    document.getElementById("app").innerHTML =
      '<div class="wrap head-wrap">' + crumbs("agents", "Agents", c, a.name) +
      '<div class="ident" style="' + hv(c) + '"><span class="big-tile" aria-hidden="true">' + a.emoji + "</span><div>" +
      '<p class="byline" style="margin-block-end:.5rem">' + A.avatar(a) + '<a href="#">' + esc(a.owner) + "</a>" + (a.featured ? '<span class="badge">Featured</span>' : "") + a.formats.map(function (f) { return '<span class="pill">' + A_FORMAT[f] + "</span>"; }).join("") + "</p>" +
      '<h1 class="detail-title display" style="font-size:clamp(2.25rem,1.2rem + 4vw,3.5rem)">' + esc(a.name) + "</h1>" +
      '<p class="meta nums"><span class="stars">' + A.star + a.stars.toLocaleString("en-US") + "</span><span>" + (danger ? "Can change files" : "Read-only") + "</span><span>Model: " + a.model + "</span><span>Updated " + ago(a.updated) + "</span></p>" +
      '<p class="detail-sum">' + esc(a.summary) + "</p>" + ctags(a.tags) + "</div>" +
      '<div class="actions"><a class="btn btn-primary" href="https://github.com/' + esc(a.repo) + '">' + DS.ICON.gh + 'View on GitHub</a></div></div>' +
      '<div class="quick">' + installBox("Add it to your project", installs) +
      '<div class="quick-row">' + copyBtn(prompt, "Copy a prompt for your agent") + "<span>Your agent picks the right file format.</span></div></div></div>" +
      '<div class="wrap main-tabs" id="mt"><div class="tabs" role="tablist" aria-label="Agent sections">' +
      '<button class="tab" role="tab" type="button">Overview</button><button class="tab" role="tab" type="button">Instructions</button><button class="tab" role="tab" type="button">Configuration</button>' +
      '<button class="tab" role="tab" type="button">Works with <span class="tab-count">' + (mcps.length + skills.length) + '</span></button><button class="tab" role="tab" type="button">Example session</button><button class="tab" role="tab" type="button">Discussion</button></div>' +

      '<div role="tabpanel" class="panel-pad"><div class="two"><div><div class="stats-in">' + stats(a) + "</div>" +
      '<div class="prose"><p>' + esc(a.summary) + "</p><h3>How it works</h3><ol style=\"padding-inline-start:1.25rem\">" + a.steps.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ol><h3>Good for</h3><ul>" + a.tags.map(function (t) { return "<li>Work that involves <code>" + esc(t) + "</code></li>"; }).join("") + "</ul></div>" +
      '<h2 class="sub-title">Related agents</h2><ul class="card-grid" style="grid-template-columns:repeat(auto-fill,minmax(15rem,1fr))">' + siblings.map(function (x) { return "<li>" + agentCard(x) + "</li>"; }).join("") + "</ul></div>" +
      '<aside class="side" aria-label="Details"><section><h2>Tool access</h2><div class="acc-list">' + a.tools.map(function (t) { return '<span class="acc"' + (t === "edit" || t === "run" ? ' data-risk="high"' : "") + ">" + A_TOOL[t] + "</span>"; }).join("") + '</div><p class="small">The agent asks for these. Your client still asks you before it uses them.</p></section>' +
      "<section><h2>Details</h2>" + facts([["Category", c.name], ["Works in", a.formats.map(function (f) { return A_FORMAT[f]; }).join(", ")], ["Model", a.model], ["License", "MIT"], ["Last push", longDate(a.updated)], ["Repository", a.repo]]) + '</section><section><h2>Help</h2><div class="side-links"><a href="#">Report a problem ' + ic("ext") + '</a><a href="#">Suggest an edit on GitHub ' + ic("ext") + "</a></div></section></aside></div></div>" +

      '<div role="tabpanel" class="panel-pad"><h2 class="panel-title">Instructions</h2><div class="file-head"><code>' + esc(a.slug) + ".agent.md</code>" + copyBtn(file, "Copy file") + '</div><div class="file-box" tabindex="0" role="region" aria-label="Agent file"><pre>' + esc(file) + "</pre></div><p class=\"src-note\">This is the file as published in <a href=\"#\">" + esc(a.repo) + "</a>.</p></div>" +

      '<div role="tabpanel" class="panel-pad"><h2 class="panel-title">Configuration</h2><p class="muted" style="max-width:44rem;margin-block-end:1rem">Front matter fields and how each client reads them.</p><div class="map"><table><thead><tr><th>Field</th><th>Value here</th><th>Copilot</th><th>Claude Code</th></tr></thead><tbody>' +
      "<tr><td><code>name</code></td><td>" + esc(a.slug) + "</td><td>Agent name</td><td>Subagent name</td></tr><tr><td><code>description</code></td><td>One line, shown in pickers</td><td>Shown in the agents list</td><td>Used to decide when to delegate</td></tr><tr><td><code>tools</code></td><td>" + a.tools.join(", ") + "</td><td>Mapped to tool sets</td><td>Mapped to tool names</td></tr>" + (a.mcp.length ? "<tr><td><code>mcp</code></td><td>" + a.mcp.join(", ") + "</td><td>Needs those servers configured</td><td>Needs those servers configured</td></tr>" : "") + "</tbody></table></div></div>" +

      '<div role="tabpanel" class="panel-pad"><h2 class="panel-title">Works with</h2><h3 class="sub-title" style="margin-block-start:0">MCP servers</h3>' + (mcps.length ? '<div class="link-list">' + mcps.map(function (m) { return '<a class="link-row" href="' + detailHref("mcp", m.slug) + '" style="' + hv(MCAT[m.cat]) + '"><span class="cat-tile">' + ic(m.cat) + "</span><div><b>" + esc(m.name) + "</b><small>" + svc(m).replace(/<[^>]+>/g, "") + " · " + esc(m.summary) + '</small></div><span class="stars nums">' + A.star + fmt(m.stars) + "</span></a>"; }).join("") + "</div>" : '<p class="muted">This agent needs no MCP server.</p>') +
      '<h3 class="sub-title">Skills</h3>' + (skills.length ? '<div class="link-list">' + skills.map(function (s) { return '<a class="link-row" href="' + detailHref("skills", s.slug) + '" style="' + A.hv(A.cat(s)) + '"><span class="cat-tile">' + A.icon(A.cat(s).id) + "</span><div><b>" + esc(s.name) + "</b><small>" + esc(s.summary) + '</small></div><span class="stars nums">' + A.star + fmt(s.stars) + "</span></a>"; }).join("") + "</div>" : '<p class="muted">This agent uses no skill.</p>') + "</div>" +

      '<div role="tabpanel" class="panel-pad"><h2 class="panel-title">Example session</h2><div class="chat"><div class="msg" data-who="user"><small>You</small><p>' + esc(a.ask) + '</p></div><div class="msg" data-who="agent"><small>' + esc(a.name) + "</small><p>" + esc(a.reply).replace(/`([^`]+)`/g, "<code>$1</code>") + '</p></div></div><p class="muted" style="margin-block-start:1rem;font-size:.9rem;max-width:44rem">A sample written by the author, not a live chat. Install the agent to try it on your own project.</p></div>' +
      '<div role="tabpanel" class="panel-pad">' + discussion(a.name, a.repo) + "</div></div>";
    finish();
  }

  /* ---------- Skill detail ---------- */
  function skillDetail() {
    var s = DS.get();
    var c = A.cat(s);
    document.title = s.name + ". Skill. awesome-skills mockup";
    chrome("skills");
    var items = s.setup ? s.setup.methods.map(function (m) {
      return { label: m.label, html: m.steps.map(function (st) { return DS.cmd(st.run, false) + (st.note ? '<p class="note">' + esc(st.note) + "</p>" : ""); }).join(""), note: m.note };
    }) : [
      { label: "Skills CLI", html: DS.cmd(s.install, false), note: "Needs Node.js. Installs into your agent's skills folder." },
      { label: "git", html: DS.cmd(s.clone, false), note: "Clone it, then copy the skill folders you want." },
      { label: "zip", html: DS.cmd(s.zip, true), note: "Download the archive and unpack it by hand." },
    ];
    var prompt = "Install the \"" + s.name + "\" skill from " + s.repo + " for this project. Use the install route that fits my agent and tell me what it changed.";
    var usedBy = AGENTS.filter(function (a) { return a.skills.indexOf(s.slug) > -1; });
    var mcpTwin = bySlug(MCPS, s.slug);
    var related = SKILLS.filter(function (x) { return x.slug !== s.slug && x.cat === s.cat; }).concat(SKILLS.filter(function (x) { return x.slug !== s.slug && x.cat !== s.cat; })).slice(0, 3);
    var worksWith = (mcpTwin ? '<h3 class="sub-title" style="margin-block-start:0">MCP servers</h3><div class="link-list"><a class="link-row" href="' + detailHref("mcp", mcpTwin.slug) + '" style="' + hv(MCAT[mcpTwin.cat]) + '"><span class="cat-tile">' + ic(mcpTwin.cat) + "</span><div><b>" + esc(mcpTwin.name) + "</b><small>" + esc(mcpTwin.summary) + '</small></div><span class="stars nums">' + A.star + fmt(mcpTwin.stars) + "</span></a></div>" : "") +
      '<h3 class="sub-title"' + (mcpTwin ? "" : ' style="margin-block-start:0"') + ">Agents</h3>" + (usedBy.length ? '<div class="link-list">' + usedBy.map(function (a) { return '<a class="link-row" href="' + detailHref("agents", a.slug) + '" style="' + hv(ACAT[a.cat]) + '"><span class="emoji" aria-hidden="true">' + a.emoji + "</span><div><b>" + esc(a.name) + "</b><small>" + esc(a.summary) + '</small></div><span class="stars nums">' + A.star + fmt(a.stars) + "</span></a>"; }).join("") + "</div>" : '<p class="muted">No agent in the catalogue lists this skill yet.</p>');

    document.getElementById("app").innerHTML =
      '<div class="wrap head-wrap">' + crumbs("skills", "Skills", c, s.name) +
      '<div class="ident" style="' + hv(c) + '"><span class="big-tile">' + A.icon(c.id) + "</span><div>" +
      '<p class="byline" style="margin-block-end:.5rem">' + A.avatar(s) + '<a href="#">' + esc(s.owner) + "</a>" + (s.featured ? '<span class="badge">Featured</span>' : "") + (s.isNew ? '<span class="badge">New</span>' : "") + "</p>" +
      '<h1 class="detail-title display" style="font-size:clamp(2.25rem,1.2rem + 4vw,3.5rem)">' + esc(s.name) + "</h1>" +
      '<p class="meta nums"><span class="stars">' + A.star + s.stars.toLocaleString("en-US") + "</span><span>#" + s.rank + " by stars</span><span>" + esc(s.language) + "</span><span>" + esc(s.license) + "</span><span>Listed " + ago(s.added) + "</span></p>" +
      '<p class="detail-sum">' + esc(s.summary) + "</p>" + ctags(s.tags) + "</div>" +
      '<div class="actions"><a class="btn btn-primary" href="' + esc(s.url) + '">' + DS.ICON.gh + 'View on GitHub</a></div></div>' +
      '<div class="quick">' + installBox(s.heroLabel, items) +
      '<div class="quick-row">' + copyBtn(prompt, "Copy a prompt for your agent") + "<span>Your agent picks the install route that fits it.</span></div></div></div>" +
      '<div class="wrap main-tabs" id="mt"><div class="tabs" role="tablist" aria-label="Skill sections">' +
      '<button class="tab" role="tab" type="button">Overview</button><button class="tab" role="tab" type="button">Setup</button><button class="tab" role="tab" type="button">README</button>' +
      '<button class="tab" role="tab" type="button">Works with <span class="tab-count">' + (usedBy.length + (mcpTwin ? 1 : 0)) + '</span></button><button class="tab" role="tab" type="button">Discussion</button></div>' +

      '<div role="tabpanel" class="panel-pad"><div class="two"><div><div class="stats-in">' + DS.stats(s) + "</div>" + DS.overview(s) +
      '<h2 class="sub-title">Related skills</h2><ul class="card-grid" style="grid-template-columns:repeat(auto-fill,minmax(15rem,1fr))">' + related.map(function (x) { return "<li>" + skillCard(x) + "</li>"; }).join("") + "</ul></div>" +
      '<aside class="side" aria-label="Details"><section><h2>Ranking</h2>' + DS.rank(s) + "</section><section><h2>Details</h2>" + DS.facts(s) + '</section><section><h2>Help</h2><div class="side-links"><a href="#">Report a problem ' + ic("ext") + '</a><a href="#">Suggest an edit on GitHub ' + ic("ext") + "</a></div></section></aside></div></div>" +
      '<div role="tabpanel" class="panel-pad"><h2 class="panel-title">Setup</h2>' + DS.methods(s) + "</div>" +
      '<div role="tabpanel" class="panel-pad"><h2 class="panel-title">README</h2>' + DS.readmeBlock(s) + "</div>" +
      '<div role="tabpanel" class="panel-pad"><h2 class="panel-title">Works with</h2>' + worksWith + "</div>" +
      '<div role="tabpanel" class="panel-pad">' + discussion(s.name, s.repo) + "</div></div>";
    finish();
  }

  /* ---------- Detail layouts ---------- */
  function layoutDetail() {
    var o = opt();
    var app = document.getElementById("app");
    var head = app.querySelector(".head-wrap");
    var mt = document.getElementById("mt");
    var quick = head.querySelector(".quick");
    var ident = head.querySelector(".ident");
    if (o === "2") {
      var btns = [].slice.call(mt.querySelectorAll("[role=tablist] [role=tab]"));
      var panels = [].slice.call(mt.querySelectorAll(":scope > [role=tabpanel]"));
      var side = mt.querySelector("aside.side");
      var sideHtml = side ? side.innerHTML : "";
      var toc = '<nav class="rd-toc" aria-label="On this page"><h2>On this page</h2><ol>';
      var main = "";
      panels.forEach(function (p, i) {
        var label = btns[i].firstChild.textContent.trim();
        var t = p.querySelector(":scope > .panel-title");
        if (t) t.remove();
        var two = p.querySelector(":scope > .two");
        var inner = two ? two.firstElementChild.innerHTML : p.innerHTML;
        toc += '<li><a href="#sec-' + i + '">' + esc(label) + "</a></li>";
        main += '<section class="rd-sec" id="sec-' + i + '"><h2 class="rd-h">' + esc(label) + "</h2>" + inner + "</section>";
      });
      toc += "</ol></nav>";
      var rail = '<aside class="rd-rail" aria-label="Install and details">' + quick.outerHTML + toc + '<div class="side">' + sideHtml + "</div></aside>";
      quick.remove();
      mt.className = "wrap rd";
      mt.innerHTML = '<div class="rd-main">' + main + "</div>" + rail;
      return true;
    }
    var band = document.createElement("div");
    band.className = "poster-band";
    band.setAttribute("style", ident.getAttribute("style"));
    head.parentNode.insertBefore(band, head);
    band.appendChild(head);
    var st = mt.querySelector(".stats-in");
    if (st) { st.className = "poster-stats"; head.insertBefore(st, quick); }
    return true;
  }

  function finish() {
    var custom = layoutDetail();
    var mt = document.getElementById("mt");
    if (!(custom && opt() === "2")) A.tabs(mt);
    DS.wire(document);
    var f = document.querySelector("[data-tool-filter]");
    if (f) f.addEventListener("input", function () {
      var q = f.value.trim().toLowerCase();
      [].forEach.call(document.querySelectorAll(".tool"), function (t) { t.hidden = q && t.dataset.name.toLowerCase().indexOf(q) < 0; });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var page = document.body.getAttribute("data-page");
    var type = param("type");
    if (["skills", "mcp", "agents"].indexOf(type) < 0) type = "mcp";
    var LISTS = { skills: SKILLS, mcp: MCPS, agents: AGENTS };
    var LABEL = { skills: "Skill", mcp: "Server", agents: "Agent" };
    if (page === "list") {
      chrome(type);
      ({ skills: skillList, mcp: mcpList, agents: agentList })[type]();
    } else if (page === "detail") {
      ({ skills: skillDetail, mcp: mcpDetail, agents: agentDetail })[type]();
    }
    var bar = document.querySelector(".mock-bar nav");
    if (!bar) return;
    [].forEach.call(bar.querySelectorAll("a[href^=opt]"), function (a) { a.href = a.getAttribute("href").split("?")[0] + "?type=" + type; });
    var pick = document.createElement("span");
    bar.appendChild(pick);
    var html = '<label class="mock-pick">Type <select data-pick-type>' + ["skills", "mcp", "agents"].map(function (t) { return '<option value="' + t + '"' + (t === type ? " selected" : "") + ">" + ({ skills: "Skills", mcp: "MCP servers", agents: "Agents" })[t] + "</option>"; }).join("") + "</select></label>";
    if (page === "detail") {
      var cur = param(KEY[type]) || LISTS[type][type === "skills" ? 2 : 0].slug;
      html += '<label class="mock-pick">' + LABEL[type] + ' <select data-pick-item>' + LISTS[type].map(function (x) { return '<option value="' + x.slug + '"' + (x.slug === cur ? " selected" : "") + ">" + esc(x.name) + "</option>"; }).join("") + "</select></label>";
    }
    pick.innerHTML = html;
    pick.querySelector("[data-pick-type]").addEventListener("change", function (e) { location.href = location.pathname + "?type=" + e.target.value; });
    var it = pick.querySelector("[data-pick-item]");
    if (it) it.addEventListener("change", function (e) { location.href = location.pathname + "?type=" + type + "&" + KEY[type] + "=" + e.target.value; });
  });

  window.MK = { mcps: MCPS, agents: AGENTS };
})();
