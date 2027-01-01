import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { CATEGORY_KEYWORDS, discoveryCategories } from "../lib/discovery-categories.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const catalogue = JSON.parse(readFileSync(path.resolve(here, "..", "..", "contents", "categories.json"), "utf8"));

const repo = (fields = {}) => ({ topics: [], description: "", ...fields });
const ids = (categories) => categories.map((category) => category.id);
const sample = [
  { id: "security", name: "Security", hue: 5 },
  { id: "languages", name: "Languages and frameworks", hue: 235 },
  { id: "dotnet", name: ".NET", hue: 250 },
];

test("Should_MatchCategory_When_TopicMatches", () => {
  assert.deepEqual(ids(discoveryCategories(repo({ topics: ["dotnet"] }), sample)), ["dotnet"]);
});

test("Should_MatchCategory_When_DescriptionMatches", () => {
  assert.deepEqual(ids(discoveryCategories(repo({ description: "Security checks for every pull" }), sample)), ["security"]);
});

test("Should_ReturnEmpty_When_NothingMatches", () => {
  assert.deepEqual(discoveryCategories(repo({ description: "Zebra photos and birds" }), sample), []);
});

test("Should_KeepCatalogueOrder_When_SeveralMatch", () => {
  const categories = discoveryCategories(repo({ topics: ["typescript"], description: "secure audit tool" }), sample);
  assert.deepEqual(ids(categories), ["security", "languages"]);
});

test("Should_ReturnCatalogueName_When_Matched", () => {
  assert.deepEqual(discoveryCategories(repo({ topics: ["typescript"] }), sample)[0], {
    id: "languages",
    name: "Languages and frameworks",
    hue: 235,
  });
});

test("Should_NotMatchInsideWord_When_KeywordIsPartOfWord", () => {
  const webApps = [{ id: "web-apps", name: "Web apps", hue: 215 }];
  assert.deepEqual(discoveryCategories(repo({ description: "Rapid webhook helpers" }), webApps), []);
  assert.deepEqual(ids(discoveryCategories(repo({ description: "Web API helpers" }), webApps)), ["web-apps"]);
});

test("Should_MatchDotnet_When_AspNetDescription", () => {
  assert.deepEqual(ids(discoveryCategories(repo({ description: "ASP.NET Core helpers" }), sample)), ["dotnet"]);
});

test("Should_MatchPlural_When_KeywordHasPluralForm", () => {
  const agentBuilding = [{ id: "agent-building", name: "Agent building", hue: 275 }];
  assert.deepEqual(ids(discoveryCategories(repo({ topics: ["orchestrators"] }), agentBuilding)), ["agent-building"]);
});

test("Should_HaveRules_When_CategoryInCatalogue", () => {
  const missing = catalogue.map((category) => category.id).filter((id) => !(id in CATEGORY_KEYWORDS));
  assert.deepEqual(missing, []);
});
