import { strict as assert } from "node:assert";
import { test } from "node:test";
import { createGreeting } from "../src/greeting.js";

test("creates greeting for learner", () => {
    const name = "API learner";
    const result = createGreeting(name);

    assert.equal(result, "Hello, API learner! Your TypeScript setup works.");
});

test("trims surrounding whitespace", () => {
    const name = "   API learner   ";
    const result = createGreeting(name);

    assert.equal(result, "Hello, API learner! Your TypeScript setup works.");
});

test("rejects blank names", () => {
    const name = "   ";
    assert.throws(() => createGreeting(name), {
        message: "Name must not be blank.",
    });
});
