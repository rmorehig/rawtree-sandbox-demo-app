import test from "node:test";
import assert from "node:assert/strict";

import { summarizeSandboxRun } from "../src/index.js";

test("summarizes sandbox events", () => {
  const summary = summarizeSandboxRun([
    { type: "command", status: "success" },
    { type: "command", status: "failed" },
    { type: "metric", status: "success" }
  ]);

  assert.deepEqual(summary, {
    commands: 2,
    failures: 1,
    total: 3
  });
});
