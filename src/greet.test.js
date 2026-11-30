import { test } from "node:test";
import assert from "node:assert/strict";
import { greet, shout } from "./greet.js";
test("greet", () => assert.equal(greet("QA"), "Hi, QA!"));
test("shout", () => assert.equal(shout("qa"), "HI, QA!"));
