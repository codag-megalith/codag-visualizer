import { test } from "node:test";
import assert from "node:assert/strict";
import { listWorkflows } from "../dist/tools.js";

function makeIndex(count) {
    const workflows = Array.from({ length: count }, (_, i) => ({
        name: `wf-${i}`,
        nodeIds: [],
    }));
    return { graph: { workflows }, nodeById: new Map() };
}

test("final partial page has no pagination hint", () => {
    const r = listWorkflows(makeIndex(25), 20, 20);
    assert.equal(r.workflows.length, 5);
    assert.equal(r.hint, undefined);
});

test("final exact-fit page has no pagination hint", () => {
    const r = listWorkflows(makeIndex(40), 20, 20);
    assert.equal(r.workflows.length, 20);
    assert.equal(r.hint, undefined);
});

test("non-final page hints at the next offset", () => {
    const r = listWorkflows(makeIndex(25), 20, 0);
    assert.equal(r.workflows.length, 20);
    assert.match(r.hint, /offset=20/);
});

test("single page has no pagination hint", () => {
    const r = listWorkflows(makeIndex(10), 20, 0);
    assert.equal(r.hint, undefined);
});
