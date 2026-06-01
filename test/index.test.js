const assert = require("assert");
const { sanitizePrompt } = require("../src/index");

assert.strictEqual(sanitizePrompt("a\u200Bb"), "ab");
assert.strictEqual(sanitizePrompt("a   b"), "a b");
assert.strictEqual(sanitizePrompt("x\n\n\n\ny"), "x\n\ny");
console.log("ok");
