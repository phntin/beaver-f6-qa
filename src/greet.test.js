import { test } from "node:test";
import assert from "node:assert/strict";
import { greet, shout, whisper } from "./greet.js";
test("greet", () => assert.equal(greet("QA"), "Yo, QA!"));
test("shout", () => assert.equal(shout("qa"), "YO, QA!"));
test("whisper", () => assert.equal(whisper("QA"), "yo, qa!"));
