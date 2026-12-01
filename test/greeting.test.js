"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var node_assert_1 = require("node:assert");
var node_test_1 = require("node:test");
var greeting_js_1 = require("../src/greeting.js");
(0, node_test_1.test)("creates greeting for learner", function () {
    var name = "API learner";
    var result = (0, greeting_js_1.createGreeting)(name);
    node_assert_1.strict.equal(result, "Hello, API learner! Your TypeScript setup works.");
});
(0, node_test_1.test)("trims surrounding whitespace", function () {
    var name = "   API learner   ";
    var result = (0, greeting_js_1.createGreeting)(name);
    node_assert_1.strict.equal(result, "Hello, API learner! Your TypeScript setup works.");
});
(0, node_test_1.test)("rejects blank names", function () {
    var name = "   ";
    node_assert_1.strict.throws(function () { return (0, greeting_js_1.createGreeting)(name); }, {
        message: "Name must not be blank.",
    });
});
