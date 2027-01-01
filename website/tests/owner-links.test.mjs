import { strict as assert } from "node:assert";
import { test } from "node:test";
import { githubProfileUrl, ownerOf } from "../lib/owner-links.mjs";

test("builds the GitHub profile URL for an owner", () => {
  assert.equal(githubProfileUrl("anthropics"), "https://github.com/anthropics");
});

test("reads the owner from an owner/repo string", () => {
  assert.equal(ownerOf("anthropics/skills"), "anthropics");
  assert.equal(ownerOf("owner-only"), "owner-only");
});

test("returns null when there is no repository", () => {
  assert.equal(ownerOf(null), null);
  assert.equal(ownerOf(undefined), null);
  assert.equal(ownerOf(""), null);
  assert.equal(ownerOf("/repo"), null);
});
