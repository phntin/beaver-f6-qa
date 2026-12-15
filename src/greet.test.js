import { test } from "node:test";
import assert from "node:assert/strict";
import { greet, shout, whisper, farewell, cheer } from "./greet.js";
test("greet", () => assert.equal(greet("QA"), "Yo, QA!"));
test("shout", () => assert.equal(shout("qa"), "YO, QA!"));
test("whisper", () => assert.equal(whisper("QA"), "yo, qa!"));
test("farewell", () => assert.equal(farewell("QA"), "Bye, QA!"));
test("cheer", () => assert.equal(cheer("QA"), "Yo, QA!?"));
// QA: fails on the first CI attempt only, passes when the job is re-run.
test("flaky on first attempt", () => assert.notEqual(process.env.GITHUB_RUN_ATTEMPT, "1"));
// re-run check after the token got Actions: write
