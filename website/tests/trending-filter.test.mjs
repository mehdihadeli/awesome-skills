import { strict as assert } from "node:assert";
import { test } from "node:test";
import { matchesDirectoryDiscovery, matchesSkillDiscovery, matchesTrendingKind, topicKindsFor } from "../lib/trending-filter.mjs";

test("matches only catalogue repositories of the requested kind", () => {
  assert.equal(matchesTrendingKind({ inCatalogue: true, kinds: ["skills", "tools"] }, "skills"), true);
  assert.equal(matchesTrendingKind({ inCatalogue: true, kinds: ["tools"] }, "skills"), false);
  assert.equal(matchesTrendingKind({ inCatalogue: false, kinds: ["skills"] }, "skills"), false);
});

test("skill discovery includes candidates outside the catalogue", () => {
  assert.equal(matchesSkillDiscovery({ inCatalogue: false, kinds: [] }), true);
  assert.equal(matchesSkillDiscovery({ inCatalogue: true, kinds: ["skills", "tools"] }), true);
  assert.equal(matchesSkillDiscovery({ inCatalogue: true, kinds: ["tools"] }), false);
});

test("matchesTrendingKind still excludes candidates outside the catalogue", () => {
  assert.equal(matchesTrendingKind({ inCatalogue: false, kinds: [] }, "skills"), false);
});

test("directory discovery keeps catalogue repos of the kind and candidates matching its topics", () => {
  assert.equal(matchesDirectoryDiscovery({ inCatalogue: true, kinds: ["mcp"], topicKinds: [] }, "mcp"), true);
  assert.equal(matchesDirectoryDiscovery({ inCatalogue: true, kinds: ["tools"], topicKinds: [] }, "mcp"), false);
  assert.equal(matchesDirectoryDiscovery({ inCatalogue: false, kinds: [], topicKinds: ["mcp"] }, "mcp"), true);
  assert.equal(matchesDirectoryDiscovery({ inCatalogue: false, kinds: [], topicKinds: ["tools"] }, "mcp"), false);
  assert.equal(matchesDirectoryDiscovery({ inCatalogue: false, kinds: [], topicKinds: [] }, "tools"), false);
});

test("learning discovery keeps catalogue learning repos and candidates with learning topics", () => {
  assert.equal(matchesDirectoryDiscovery({ inCatalogue: true, kinds: ["learning"], topicKinds: [] }, "learning"), true);
  assert.equal(matchesDirectoryDiscovery({ inCatalogue: false, kinds: [], topicKinds: ["learning"] }, "learning"), true);
  assert.equal(matchesDirectoryDiscovery({ inCatalogue: false, kinds: [], topicKinds: ["agents"] }, "learning"), false);
});

test("topicKindsFor maps GitHub topics to directory kinds", () => {
  assert.deepEqual(topicKindsFor(["mcp-server", "typescript"]), ["mcp"]);
  assert.deepEqual(topicKindsFor(["agent-framework"]), ["tools"]);
  assert.deepEqual(topicKindsFor(["mcp", "coding-agent"]), ["mcp", "tools"]);
  assert.deepEqual(topicKindsFor(["ai-agents"]), ["agents"]);
  assert.deepEqual(topicKindsFor(["ai-for-beginners"]), ["learning"]);
  assert.deepEqual(topicKindsFor(["python"]), []);
  assert.deepEqual(topicKindsFor(), []);
});