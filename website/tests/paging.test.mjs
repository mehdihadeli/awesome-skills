import { test } from "node:test";
import assert from "node:assert/strict";
import { PAGE_SIZE, nextCount, takePage } from "../lib/paging.mjs";

const range = (n) => Array.from({ length: n }, (_, i) => i + 1);

test("Should_ShowFirstPageOnly_When_ListIsLonger", () => {
  const page = takePage(range(45), PAGE_SIZE);
  assert.equal(page.items.length, 20);
  assert.equal(page.items[0], 1);
  assert.equal(page.items[19], 20);
  assert.equal(page.remaining, 25);
});

test("Should_AppendNextPage_When_LoadMore", () => {
  const count = nextCount(PAGE_SIZE);
  const page = takePage(range(45), count);
  assert.equal(count, 40);
  assert.equal(page.items.length, 40);
  assert.equal(page.remaining, 5);
});

test("Should_ShowRemainderAndNoMore_When_LastPage", () => {
  const page = takePage(range(45), 60);
  assert.equal(page.items.length, 45);
  assert.equal(page.remaining, 0);
});

test("Should_ShowWholeList_When_ShorterThanPage", () => {
  const page = takePage(range(7), PAGE_SIZE);
  assert.equal(page.items.length, 7);
  assert.equal(page.remaining, 0);
});

test("Should_ResetToFirstPage_When_CountRestarted", () => {
  const afterLoadMore = nextCount(nextCount(PAGE_SIZE));
  assert.equal(afterLoadMore, 60);
  const reset = takePage(range(100), PAGE_SIZE);
  assert.equal(reset.items.length, 20);
  assert.equal(reset.remaining, 80);
});

test("Should_ReturnEmpty_When_NoItems", () => {
  const page = takePage([], PAGE_SIZE);
  assert.deepEqual(page, { items: [], remaining: 0 });
});
