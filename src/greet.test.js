import { test } from "node:test";
import assert from "node:assert/strict";
import { greet, shout, whisper, farewell } from "./greet.js";
test("greet", () => assert.equal(greet("QA"), "Yo, QA!"));
test("shout", () => assert.equal(shout("qa"), "YO, QA!"));
test("whisper", () => assert.equal(whisper("QA"), "yo, qa!"));
test("farewell", () => assert.equal(farewell("QA"), "Bye, QA!"));
test("greet hello", () => assert.equal(greet("QA"), "Hello, QA!"));
