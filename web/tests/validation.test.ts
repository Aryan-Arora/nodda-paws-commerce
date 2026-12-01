import test from "node:test";
import assert from "node:assert/strict";
import { emailPattern, phonePattern, pinPattern, money } from "../src/lib/config.ts";
test("Indian phone validation", () => {
  assert.equal(phonePattern.test("9650767651"), true);
  assert.equal(phonePattern.test("1234567890"), false);
});
test("PIN validation", () => {
  assert.equal(pinPattern.test("110018"), true);
  assert.equal(pinPattern.test("11001"), false);
});
test("email validation", () => {
  assert.equal(emailPattern.test("hello@example.com"), true);
  assert.equal(emailPattern.test("bad@"), false);
});
test("money converts integer paise to INR", () => {
  assert.match(money(49900), /499/);
  assert.match(money(49950), /499\.50/);
});
